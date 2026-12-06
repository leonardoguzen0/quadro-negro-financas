#!/usr/bin/env python3
"""
Converte src/data/<VIDEO_ID>/roteiro.txt em um documento Word formatado
src/data/<VIDEO_ID>/roteiro.docx (pronto para abrir no Google Docs).
"""

from __future__ import annotations

import argparse
import re
from pathlib import Path

from docx import Document
from docx.shared import Pt, RGBColor


def build_docx(roteiro_txt: Path, output_docx: Path) -> None:
    text = roteiro_txt.read_text(encoding="utf-8")
    doc = Document()

    video_id_m = re.search(r"^VIDEO_ID\s*:\s*(.+)$", text, flags=re.MULTILINE)
    titulo_m = re.search(r"^TITULO_BASE\s*:\s*(.+)$", text, flags=re.MULTILINE)

    video_id = video_id_m.group(1).strip() if video_id_m else roteiro_txt.parent.name
    titulo = titulo_m.group(1).strip() if titulo_m else video_id

    h0 = doc.add_heading(titulo, level=0)
    h0.runs[0].font.color.rgb = RGBColor(0x1A, 0x24, 0x21)

    meta = doc.add_paragraph()
    r_meta = meta.add_run(f"VIDEO_ID: {video_id}  |  Quadro Negro Finanças")
    r_meta.italic = True
    r_meta.font.size = Pt(10.5)
    r_meta.font.color.rgb = RGBColor(0x55, 0x66, 0x60)

    blocks = re.split(r"\n?---\n?", text)
    for block in blocks:
        block = block.strip()
        if not block or block.startswith("VIDEO_ID:"):
            continue

        header_m = re.match(r"^\[([^\]]+)\]\s*", block)
        if not header_m:
            continue

        clip_name = header_m.group(1).strip()
        body = block[header_m.end() :].strip()

        doc.add_heading(clip_name, level=1)

        visual_m = re.search(
            r"VISUAL\s*:\s*(.+?)(?=\n\s*NARRA[ÇC][ÃA]O\s*:|$)",
            body,
            flags=re.IGNORECASE | re.DOTALL,
        )
        narracao_m = re.search(
            r"NARRA[ÇC][ÃA]O\s*:\s*(.+)$",
            body,
            flags=re.IGNORECASE | re.DOTALL,
        )

        if visual_m:
            p_vis = doc.add_paragraph()
            r_lbl = p_vis.add_run("VISUAL: ")
            r_lbl.bold = True
            r_lbl.font.color.rgb = RGBColor(0x1E, 0x6B, 0x52)
            r_txt = p_vis.add_run(visual_m.group(1).strip())
            r_txt.italic = True

        if narracao_m:
            p_nar = doc.add_paragraph()
            r_lbl = p_nar.add_run("NARRAÇÃO:\n")
            r_lbl.bold = True
            r_lbl.font.color.rgb = RGBColor(0x1A, 0x24, 0x21)
            r_txt = p_nar.add_run(narracao_m.group(1).strip())
            r_txt.font.size = Pt(11.5)

    output_docx.parent.mkdir(parents=True, exist_ok=True)
    doc.save(str(output_docx))
    print(f"[OK] Gerado: {output_docx}")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("roteiro_txt", type=Path)
    parser.add_argument("--out", type=Path, default=None)
    args = parser.parse_args()
    out = args.out or args.roteiro_txt.with_suffix(".docx")
    build_docx(args.roteiro_txt, out)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
