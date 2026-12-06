#!/usr/bin/env python3
"""
Gera efeitos sonoros (SFX) limpos, orgânicos e 100% livres de copyright
em public/sfx/ usando síntese procedural em Python + FFmpeg (MP3 128kbps):
  - chalk_write.mp3
  - pop.mp3
  - whoosh.mp3
  - alert_drop.mp3
  - crack.mp3
  - cash_ding.mp3
"""

from __future__ import annotations

import math
import random
import struct
import subprocess
import tempfile
import wave
from pathlib import Path

SAMPLE_RATE = 44100
PROJECT_ROOT = Path(__file__).resolve().parent.parent
SFX_DIR = PROJECT_ROOT / "public" / "sfx"


def clamp(v: float) -> float:
    return max(-0.98, min(0.98, v))


def write_mp3(name: str, samples: list[float]) -> Path:
    SFX_DIR.mkdir(parents=True, exist_ok=True)
    out_mp3 = SFX_DIR / f"{name}.mp3"

    # Normaliza pico suave para ~0.85 evitando clipping
    peak = max((abs(s) for s in samples), default=1.0)
    gain = 0.85 / peak if peak > 1e-6 else 1.0

    pcm = bytearray()
    for s in samples:
        val = int(clamp(s * gain) * 32767)
        pcm.extend(struct.pack("<h", val))

    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        wav_path = Path(tmp.name)

    try:
        with wave.open(str(wav_path), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(SAMPLE_RATE)
            wf.writeframes(bytes(pcm))

        proc = subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-i",
                str(wav_path),
                "-ar",
                str(SAMPLE_RATE),
                "-ac",
                "1",
                "-b:a",
                "128k",
                str(out_mp3),
            ],
            capture_output=True,
            text=True,
        )
        if proc.returncode != 0:
            raise RuntimeError(f"FFmpeg falhou em {name}: {proc.stderr}")
    finally:
        wav_path.unlink(missing_ok=True)

    print(f"[OK] {out_mp3.relative_to(PROJECT_ROOT)} ({out_mp3.stat().st_size} bytes)")
    return out_mp3


def lowpass(samples: list[float], cutoff_hz: float) -> list[float]:
    dt = 1.0 / SAMPLE_RATE
    rc = 1.0 / (2.0 * math.pi * cutoff_hz)
    alpha = dt / (rc + dt)
    out = []
    y = 0.0
    for x in samples:
        y = y + alpha * (x - y)
        out.append(y)
    return out


def highpass(samples: list[float], cutoff_hz: float) -> list[float]:
    dt = 1.0 / SAMPLE_RATE
    rc = 1.0 / (2.0 * math.pi * cutoff_hz)
    alpha = rc / (rc + dt)
    out = []
    y = 0.0
    prev_x = 0.0
    for x in samples:
        y = alpha * (y + x - prev_x)
        prev_x = x
        out.append(y)
    return out


def gen_chalk_write() -> list[float]:
    """Textura porosa de giz riscando a lousa em 3 traços rápidos."""
    rng = random.Random(101)
    dur = 0.62
    n = int(dur * SAMPLE_RATE)
    raw = [rng.uniform(-1.0, 1.0) for _ in range(n)]
    # Banda áspera de giz (1.8kHz - 5.2kHz)
    band = lowpass(highpass(raw, 1800.0), 5200.0)
    out = []
    for i, s in enumerate(band):
        t = i / SAMPLE_RATE
        # 3 pequenos gestos de escrita com micro-pausas
        stroke = (
            math.exp(-((t - 0.11) / 0.075) ** 2)
            + 0.85 * math.exp(-((t - 0.30) / 0.085) ** 2)
            + 0.72 * math.exp(-((t - 0.48) / 0.08) ** 2)
        )
        grit = 0.7 + 0.3 * math.sin(2 * math.pi * 42 * t)
        fade_in = min(1.0, t / 0.015)
        fade_out = min(1.0, (dur - t) / 0.04)
        out.append(s * stroke * grit * fade_in * fade_out)
    return out


def gen_pop() -> list[float]:
    """Pop limpo e orgânico (entrada de elementos/mascote)."""
    dur = 0.15
    n = int(dur * SAMPLE_RATE)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 250.0 + 480.0 * (1.0 - math.exp(-t * 28.0))
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        env = math.sin(min(1.0, t / 0.012) * math.pi / 2) * math.exp(-t * 26.0)
        out.append((0.8 * math.sin(phase) + 0.2 * math.sin(phase * 2.0)) * env)
    return out


def gen_whoosh() -> list[float]:
    """Whoosh suave de transição/seta desenhando no ar."""
    rng = random.Random(202)
    dur = 0.36
    n = int(dur * SAMPLE_RATE)
    raw = [rng.uniform(-1.0, 1.0) for _ in range(n)]
    filtered = lowpass(highpass(raw, 280.0), 1900.0)
    out = []
    for i, s in enumerate(filtered):
        t = i / SAMPLE_RATE
        u = t / dur
        env = math.sin(math.pi * u) ** 1.6
        tonal = 0.15 * math.sin(2 * math.pi * (180.0 + 220.0 * math.sin(math.pi * u)) * t)
        out.append((s * 1.15 + tonal) * env)
    return out


def gen_alert_drop() -> list[float]:
    """Impacto grave limpo para alertas, riscos vermelhos e revelações."""
    dur = 0.44
    n = int(dur * SAMPLE_RATE)
    out = []
    phase = 0.0
    phase2 = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 165.0 * math.exp(-t * 6.5) + 52.0
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        phase2 += 2.0 * math.pi * (freq * 1.5) / SAMPLE_RATE
        attack = min(1.0, t / 0.008)
        env = attack * math.exp(-t * 7.2)
        out.append((0.78 * math.sin(phase) + 0.22 * math.sin(phase2)) * env)
    return out


def gen_crack() -> list[float]:
    """Estalo seco e granulado (cofrinho rachando, corrente cortada, régua quebrando)."""
    rng = random.Random(303)
    dur = 0.34
    n = int(dur * SAMPLE_RATE)
    raw = [rng.uniform(-1.0, 1.0) for _ in range(n)]
    crisp = lowpass(highpass(raw, 1100.0), 7500.0)
    out = []
    hits = [(0.02, 0.012, 1.0), (0.085, 0.016, 0.72), (0.165, 0.022, 0.55)]
    for i, s in enumerate(crisp):
        t = i / SAMPLE_RATE
        env = 0.0
        for center, width, amp in hits:
            if t >= center:
                env += amp * math.exp(-(t - center) / width)
        thump = 0.25 * math.sin(2 * math.pi * 120.0 * t) * math.exp(-t * 28.0)
        out.append(s * env + thump)
    return out


def gen_cash_ding() -> list[float]:
    """Sino cristalino suave (moeda, lucro, clique de dinheiro criado)."""
    dur = 0.58
    n = int(dur * SAMPLE_RATE)
    out = []
    for i in range(n):
        t = i / SAMPLE_RATE
        attack = min(1.0, t / 0.005)
        e1 = math.exp(-t * 7.5)
        e2 = math.exp(-t * 10.5)
        e3 = math.exp(-t * 16.0)
        sig = (
            0.55 * math.sin(2 * math.pi * 1567.98 * t) * e1  # G6
            + 0.30 * math.sin(2 * math.pi * 2349.32 * t) * e2  # D7
            + 0.15 * math.sin(2 * math.pi * 3135.96 * t) * e3  # G7
        )
        out.append(sig * attack)
    return out


def main() -> int:
    write_mp3("chalk_write", gen_chalk_write())
    write_mp3("pop", gen_pop())
    write_mp3("whoosh", gen_whoosh())
    write_mp3("alert_drop", gen_alert_drop())
    write_mp3("crack", gen_crack())
    write_mp3("cash_ding", gen_cash_ding())
    print("Todos os 6 SFX gerados com sucesso em public/sfx/!")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
