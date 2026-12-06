#!/usr/bin/env python3
"""
Gera narração em MP3 via edge-tts (pt-BR-AntonioNeural) e extrai timestamps
palavra por palavra (WordBoundary) já convertidos para frames exatos (30 fps).

Organização padrão por vídeo (--video <VIDEO_ID>):
  - Áudio : public/audio/<VIDEO_ID>/<slug>.mp3
  - JSON  : src/data/<VIDEO_ID>/<slug>_timestamps.json
  - clipId: <VIDEO_ID>-Clipe01 (sempre com hífen e zero à esquerda)

Exemplos de uso:
  # 1) Bloco de texto direto dentro de um vídeo
  python scripts/gerar_audio.py --video video01-juros-compostos --clip Clipe01 --text "Seu roteiro aqui..."

  # 2) Arquivo de roteiro completo dividido em vários clipes (gera todos em lote na pasta do vídeo)
  python scripts/gerar_audio.py --video video01-juros-compostos --script roteiro_video01.txt

  # 3) Modo avulso (sem --video)
  python scripts/gerar_audio.py --clip Clipe01-Teste --text "Seu roteiro aqui..."
"""

from __future__ import annotations

import argparse
import asyncio
import json
import re
import socket
import sys
from pathlib import Path
from typing import Any

import aiohttp
import edge_tts

DEFAULT_VOICE = "pt-BR-AntonioNeural"
DEFAULT_FPS = 30
DEFAULT_TAIL_SEC = 0.65
TICKS_PER_SECOND = 10_000_000  # 1 tick do Edge TTS = 100 nanossegundos

PROJECT_ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = PROJECT_ROOT / "public" / "audio"
DATA_DIR = PROJECT_ROOT / "src" / "data"


def normalize_video_id(raw_video: str) -> str:
    """
    Normaliza VIDEO_ID para kebab-case válido no Remotion e em nomes de pastas.
    Ex.: 'Video 01_Juros Compostos' -> 'video01-juros-compostos'.
    """
    cleaned = re.sub(r"[^A-Za-z0-9_\-\s]", "", raw_video.strip().lower())
    parts = [p for p in re.split(r"[_\-\s]+", cleaned) if p]
    if not parts:
        raise ValueError(f"VIDEO_ID inválido: {raw_video!r}")
    return "-".join(parts)


def normalize_clip_id(raw_name: str, video_id: str | None = None) -> tuple[str, str]:
    """
    Normaliza o nome do clipe para:
      - clip_id: ID válido no Remotion (apenas letras, números e hífen; NUNCA underline).
        Com video_id -> '<video_id>-Clipe01' (preservando zero à esquerda).
      - slug: nome seguro de arquivo em minúsculas (ex.: 'clipe01').
    """
    cleaned = re.sub(r"[^A-Za-z0-9_\-\s]", "", raw_name.strip())
    parts = [p for p in re.split(r"[_\-\s]+", cleaned) if p]
    if not parts:
        raise ValueError(f"Nome de clipe inválido: {raw_name!r}")

    normalized_parts = []
    for part in parts:
        # Garante zero à esquerda em padrões Clipe1 -> Clipe01
        m = re.fullmatch(r"(clipe)(\d+)", part, flags=re.IGNORECASE)
        if m:
            num = int(m.group(2))
            normalized_parts.append(f"Clipe{num:02d}")
        else:
            normalized_parts.append(part[0].upper() + part[1:])

    local_clip_id = "-".join(normalized_parts)

    if video_id:
        norm_video = normalize_video_id(video_id)
        prefix_lower = f"{norm_video}-"
        if local_clip_id.lower().startswith(prefix_lower):
            suffix = local_clip_id[len(prefix_lower) :]
            full_clip_id = f"{norm_video}-{suffix}"
            slug = re.sub(r"[^a-z0-9]+", "_", suffix.lower()).strip("_")
        else:
            full_clip_id = f"{norm_video}-{local_clip_id}"
            slug = re.sub(r"[^a-z0-9]+", "_", local_clip_id.lower()).strip("_")
        return full_clip_id, slug

    slug = re.sub(r"[^a-z0-9]+", "_", local_clip_id.lower()).strip("_")
    return local_clip_id, slug


def clean_narration_text(text: str) -> str:
    """Limpa espaços excedentes e normaliza quebras de linha para narração fluida."""
    text = text.replace("\r\n", "\n").strip()
    text = re.sub(r"\n+", " ", text)
    text = re.sub(r"\s{2,}", " ", text)
    return text.strip()


def estimate_mp3_duration_seconds(mp3_bytes: bytes) -> float:
    """
    Estima a duração de um stream MP3 CBR gerado pelo Edge TTS (MPEG2 Layer III 24kHz 48kbps)
    lendo os headers de frames MPEG quando possível.
    """
    if not mp3_bytes:
        return 0.0

    bitrates_mpeg1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0]
    bitrates_mpeg2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0]
    sample_rates = {
        3: [44100, 48000, 32000, 0],  # MPEG 1
        2: [22050, 24000, 16000, 0],  # MPEG 2
        0: [11025, 12000, 8000, 0],   # MPEG 2.5
    }

    idx = 0
    length = len(mp3_bytes)
    total_seconds = 0.0
    frames_parsed = 0

    if length >= 10 and mp3_bytes[:3] == b"ID3":
        id3_size = (
            ((mp3_bytes[6] & 0x7F) << 21)
            | ((mp3_bytes[7] & 0x7F) << 14)
            | ((mp3_bytes[8] & 0x7F) << 7)
            | (mp3_bytes[9] & 0x7F)
        )
        idx = 10 + id3_size

    while idx + 4 <= length:
        if mp3_bytes[idx] == 0xFF and (mp3_bytes[idx + 1] & 0xE0) == 0xE0:
            version_id = (mp3_bytes[idx + 1] >> 3) & 0x03
            layer_id = (mp3_bytes[idx + 1] >> 1) & 0x03
            bitrate_idx = (mp3_bytes[idx + 2] >> 4) & 0x0F
            sr_idx = (mp3_bytes[idx + 2] >> 2) & 0x03
            padding = (mp3_bytes[idx + 2] >> 1) & 0x01

            if version_id in sample_rates and layer_id == 1:
                sr = sample_rates[version_id][sr_idx]
                br_kbps = (
                    bitrates_mpeg1[bitrate_idx]
                    if version_id == 3
                    else bitrates_mpeg2[bitrate_idx]
                )
                if sr > 0 and br_kbps > 0:
                    samples_per_frame = 1152 if version_id == 3 else 576
                    coef = 144 if version_id == 3 else 72
                    frame_size = int((coef * br_kbps * 1000) / sr) + padding
                    if frame_size > 0 and idx + frame_size <= length:
                        total_seconds += samples_per_frame / sr
                        frames_parsed += 1
                        idx += frame_size
                        continue
        idx += 1

    if frames_parsed > 0:
        return round(total_seconds, 4)

    return round((len(mp3_bytes) * 8) / 48_000, 4)


def group_words_into_segments(
    words: list[dict[str, Any]],
    max_words_per_segment: int = 11,
    pause_threshold_sec: float = 0.35,
) -> list[dict[str, Any]]:
    """
    Agrupa a lista de palavras em segmentos legíveis para legendas sincronizadas,
    quebrando em pausas naturais de fala ou ao atingir o limite de palavras.
    """
    if not words:
        return []

    segments: list[dict[str, Any]] = []
    bucket: list[dict[str, Any]] = []

    def flush() -> None:
        if not bucket:
            return
        segments.append(
            {
                "id": len(segments),
                "startSec": bucket[0]["startSec"],
                "endSec": bucket[-1]["endSec"],
                "startFrame": bucket[0]["startFrame"],
                "endFrame": bucket[-1]["endFrame"],
                "text": " ".join(w["word"] for w in bucket),
                "words": list(bucket),
            }
        )
        bucket.clear()

    for w in words:
        if bucket:
            gap = w["startSec"] - bucket[-1]["endSec"]
            if gap >= pause_threshold_sec or len(bucket) >= max_words_per_segment:
                flush()
        bucket.append(w)

    flush()
    return segments


async def synthesize_clip(
    clip_name: str,
    raw_text: str,
    *,
    video_id: str | None = None,
    voice: str = DEFAULT_VOICE,
    fps: int = DEFAULT_FPS,
    rate: str = "+0%",
    pitch: str = "+0Hz",
    tail_sec: float = DEFAULT_TAIL_SEC,
) -> tuple[Path, Path, dict[str, Any]]:
    """
    Sintetiza um único clipe via edge-tts, captura eventos WordBoundary
    e grava:
      - Com video_id: public/audio/<video_id>/<slug>.mp3 + src/data/<video_id>/<slug>_timestamps.json
      - Sem video_id: public/audio/<slug>.mp3 + src/data/<slug>_timestamps.json
    """
    norm_video = normalize_video_id(video_id) if video_id else None
    clip_id, slug = normalize_clip_id(clip_name, norm_video)
    text = clean_narration_text(raw_text)

    if not text:
        raise ValueError(f"O texto do clipe {clip_id} está vazio.")

    target_audio_dir = AUDIO_DIR / norm_video if norm_video else AUDIO_DIR
    target_data_dir = DATA_DIR / norm_video if norm_video else DATA_DIR

    target_audio_dir.mkdir(parents=True, exist_ok=True)
    target_data_dir.mkdir(parents=True, exist_ok=True)

    audio_path = target_audio_dir / f"{slug}.mp3"
    json_path = target_data_dir / f"{slug}_timestamps.json"
    audio_rel_static = f"audio/{norm_video}/{slug}.mp3" if norm_video else f"audio/{slug}.mp3"

    last_error: Exception | None = None
    audio_chunks = bytearray()
    words: list[dict[str, Any]] = []

    for attempt in range(1, 7):
        audio_chunks = bytearray()
        words = []
        connector = aiohttp.TCPConnector(family=socket.AF_INET)
        try:
            communicate = edge_tts.Communicate(
                text=text,
                voice=voice,
                rate=rate,
                pitch=pitch,
                boundary="WordBoundary",
                connector=connector,
            )
            async for chunk in communicate.stream():
                chunk_type = chunk.get("type")
                if chunk_type == "audio":
                    audio_chunks.extend(chunk["data"])
                elif chunk_type == "WordBoundary":
                    offset_ticks = int(chunk["offset"])
                    duration_ticks = int(chunk["duration"])
                    word_text = str(chunk["text"]).strip()
                    if not word_text:
                        continue

                    start_sec = round(offset_ticks / TICKS_PER_SECOND, 4)
                    end_sec = round((offset_ticks + duration_ticks) / TICKS_PER_SECOND, 4)
                    start_frame = round(start_sec * fps)
                    end_frame = max(start_frame + 1, round(end_sec * fps))

                    words.append(
                        {
                            "index": len(words),
                            "word": word_text,
                            "startSec": start_sec,
                            "endSec": end_sec,
                            "startFrame": start_frame,
                            "endFrame": end_frame,
                        }
                    )
            if audio_chunks:
                last_error = None
                break
        except Exception as exc:  # noqa: BLE001
            last_error = exc
            if attempt < 6:
                await asyncio.sleep(2.0 * attempt)
        finally:
            await connector.close()

    if last_error is not None:
        raise last_error

    if not audio_chunks:
        raise RuntimeError(f"Nenhum dado de áudio retornado pelo edge-tts para {clip_id}.")

    audio_bytes = bytes(audio_chunks)
    audio_path.write_bytes(audio_bytes)

    mp3_duration_sec = estimate_mp3_duration_seconds(audio_bytes)
    last_word_end_sec = words[-1]["endSec"] if words else 0.0
    duration_seconds = round(max(mp3_duration_sec, last_word_end_sec) + max(0.0, tail_sec), 3)
    duration_in_frames = round(duration_seconds * fps)

    segments = group_words_into_segments(words)

    payload: dict[str, Any] = {
        "clipId": clip_id,
        "slug": slug,
        "audioFile": audio_rel_static,
        "voice": voice,
        "fps": fps,
        "audioDurationSeconds": round(mp3_duration_sec, 3),
        "durationSeconds": duration_seconds,
        "durationInFrames": duration_in_frames,
        "text": text,
        "words": words,
        "segments": segments,
    }
    if norm_video:
        payload["videoId"] = norm_video

    json_path.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    return audio_path, json_path, payload


def extract_narration_only(block_text: str) -> str:
    """
    Se o bloco contiver seções estruturadas 'VISUAL:' e 'NARRAÇÃO:' (ou 'NARRACAO:'),
    extrai exclusivamente o texto da narração, ignorando instruções visuais e separadores '---'.
    """
    cleaned_lines = [
        line for line in block_text.splitlines() if not re.fullmatch(r"\s*-{3,}\s*", line)
    ]
    cleaned = "\n".join(cleaned_lines).strip()

    narration_match = re.search(
        r"(?:^|\n)\s*NARRA[ÇC][ÃA]O\s*:\s*(.*)$",
        cleaned,
        flags=re.IGNORECASE | re.DOTALL,
    )
    if narration_match:
        return narration_match.group(1).strip()

    # Remove linhas iniciadas por VISUAL: se não houver cabeçalho NARRAÇÃO:
    non_visual = [
        line
        for line in cleaned.splitlines()
        if not re.match(r"^\s*VISUAL\s*:", line, flags=re.IGNORECASE)
    ]
    return "\n".join(non_visual).strip()


def parse_multi_clip_script(script_text: str) -> list[tuple[str, str]]:
    """
    Extrai múltiplos clipes de um arquivo de roteiro estruturado.
    Formatos aceitos de cabeçalho de bloco:
      - === Clipe01 ===
      - [Clipe01]
      - # Clipe01 / ## Clipe02
      - Clipe01:
    Se o bloco tiver 'VISUAL:' e 'NARRAÇÃO:', narra somente o trecho de 'NARRAÇÃO:'.
    """
    header_pattern = re.compile(
        r"^\s*(?:={2,}\s*(?P<h1>[A-Za-z0-9_\-\s]+?)\s*={2,}"
        r"|\[(?P<h2>[A-Za-z0-9_\-\s]+?)\]"
        r"|#{1,3}\s*(?P<h3>Clipe[A-Za-z0-9_\-\s]+?)"
        r"|(?P<h4>Clipe\d+[A-Za-z0-9_\-]*)\s*:)\s*$",
        re.IGNORECASE,
    )

    clips: list[tuple[str, str]] = []
    current_name: str | None = None
    current_lines: list[str] = []

    for line in script_text.splitlines():
        match = header_pattern.match(line)
        if match:
            if current_name and any(l.strip() for l in current_lines):
                narration = extract_narration_only("\n".join(current_lines))
                if narration:
                    clips.append((current_name, narration))
            current_name = next(g for g in match.groups() if g is not None).strip()
            current_lines = []
        else:
            if current_name is not None:
                current_lines.append(line)

    if current_name and any(l.strip() for l in current_lines):
        narration = extract_narration_only("\n".join(current_lines))
        if narration:
            clips.append((current_name, narration))

    return clips


def build_arg_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Gera MP3 (edge-tts) e JSON de timestamps exatos em frames (WordBoundary) para Remotion."
    )
    parser.add_argument(
        "clip_pos",
        nargs="?",
        help="Nome/ID do clipe (ex.: Clipe01) quando usado no modo posicional.",
    )
    parser.add_argument(
        "text_or_file_pos",
        nargs="?",
        help="Texto direto ou caminho para arquivo .txt quando usado no modo posicional.",
    )
    parser.add_argument(
        "--video",
        "-v",
        help="VIDEO_ID do vídeo (ex.: video01-juros-compostos). Organiza saídas em subpastas exclusivas.",
    )
    parser.add_argument(
        "--clip",
        "-c",
        help="Nome/ID do clipe (ex.: Clipe01, Clipe02).",
    )
    parser.add_argument(
        "--text",
        "-t",
        help="Texto do roteiro do clipe.",
    )
    parser.add_argument(
        "--file",
        "-f",
        type=Path,
        help="Caminho para arquivo de texto contendo o roteiro de um único clipe.",
    )
    parser.add_argument(
        "--script",
        "-s",
        type=Path,
        help="Caminho para roteiro completo dividido em vários clipes (gera todos em lote).",
    )
    parser.add_argument(
        "--voice",
        default=DEFAULT_VOICE,
        help=f"Voz neural do Edge TTS (padrão: {DEFAULT_VOICE}).",
    )
    parser.add_argument(
        "--fps",
        type=int,
        default=DEFAULT_FPS,
        help=f"Taxa de quadros do Remotion (padrão: {DEFAULT_FPS}).",
    )
    parser.add_argument(
        "--rate",
        default="+0%",
        help="Velocidade da fala (ex.: +5%%, -5%%, padrão: +0%%).",
    )
    parser.add_argument(
        "--pitch",
        default="+0Hz",
        help="Tom da voz (ex.: +0Hz, -2Hz, padrão: +0Hz).",
    )
    parser.add_argument(
        "--tail-sec",
        type=float,
        default=DEFAULT_TAIL_SEC,
        help=f"Folga em segundos após a última palavra (padrão: {DEFAULT_TAIL_SEC}s).",
    )
    parser.add_argument(
        "--skip-existing",
        action="store_true",
        help="Pula clipes que já possuem MP3 e JSON gerados.",
    )
    return parser


async def main_async(args: argparse.Namespace) -> int:
    jobs: list[tuple[str, str]] = []

    if args.script:
        if not args.script.exists():
            print(f"[ERRO] Arquivo de roteiro não encontrado: {args.script}", file=sys.stderr)
            return 1
        raw_script = args.script.read_text(encoding="utf-8")
        jobs = parse_multi_clip_script(raw_script)
        if not jobs:
            print(
                "[ERRO] Nenhum bloco de clipe encontrado no arquivo. Use cabeçalhos como '=== Clipe01 ===' ou '[Clipe01]'.",
                file=sys.stderr,
            )
            return 1
    else:
        clip_name = args.clip or args.clip_pos
        if not clip_name:
            print(
                "[ERRO] Informe --clip <Nome> (com --text ou --file) ou --script <arquivo>.",
                file=sys.stderr,
            )
            return 1

        text: str | None = args.text
        if not text and args.file:
            if not args.file.exists():
                print(f"[ERRO] Arquivo não encontrado: {args.file}", file=sys.stderr)
                return 1
            text = args.file.read_text(encoding="utf-8")
        elif not text and args.text_or_file_pos:
            maybe_path = Path(args.text_or_file_pos)
            if maybe_path.exists() and maybe_path.is_file():
                text = maybe_path.read_text(encoding="utf-8")
            else:
                text = args.text_or_file_pos

        if not text:
            if not sys.stdin.isatty():
                text = sys.stdin.read()
            else:
                print("[ERRO] Nenhum texto fornecido (use --text, --file ou stdin).", file=sys.stderr)
                return 1

        jobs.append((clip_name, text))

    norm_video = normalize_video_id(args.video) if args.video else None
    for idx, (clip_name, text) in enumerate(jobs):
        clip_id, slug = normalize_clip_id(clip_name, norm_video)
        target_audio = (AUDIO_DIR / norm_video if norm_video else AUDIO_DIR) / f"{slug}.mp3"
        target_json = (DATA_DIR / norm_video if norm_video else DATA_DIR) / f"{slug}_timestamps.json"

        if args.skip_existing and target_audio.exists() and target_json.exists():
            print(f"[SKIP] {clip_id} já existe.", flush=True)
            continue

        audio_path, json_path, payload = await synthesize_clip(
            clip_name,
            text,
            video_id=args.video,
            voice=args.voice,
            fps=args.fps,
            rate=args.rate,
            pitch=args.pitch,
            tail_sec=args.tail_sec,
        )
        print(
            f"[OK] {payload['clipId']} | {payload['durationSeconds']}s "
            f"({payload['durationInFrames']} frames @ {payload['fps']}fps) | "
            f"{len(payload['words'])} palavras",
            flush=True,
        )
        print(f"     MP3 : {audio_path.relative_to(PROJECT_ROOT)}", flush=True)
        print(f"     JSON: {json_path.relative_to(PROJECT_ROOT)}", flush=True)
        if idx + 1 < len(jobs):
            await asyncio.sleep(1.2)

    return 0


def main() -> int:
    if sys.platform == "win32":
        asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())
    parser = build_arg_parser()
    args = parser.parse_args()
    return asyncio.run(main_async(args))


if __name__ == "__main__":
    raise SystemExit(main())
