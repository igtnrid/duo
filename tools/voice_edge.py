#!/usr/bin/env python
"""Generate semua suara Duolexia memakai Edge TTS (gratis, tanpa API key).

Contoh:
    pip install edge-tts
    python voice_edge.py
    python voice_edge.py --voice ardi --rate -10%
"""

import argparse
import asyncio
import csv
import os
import sys
import time

try:
    import edge_tts
except ImportError:
    sys.exit("edge-tts belum terpasang. Jalankan: pip install edge-tts")

VOICES = {
    "gadis": "id-ID-GadisNeural",  # perempuan
    "ardi": "id-ID-ArdiNeural",    # laki-laki
}

HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_CSV = os.path.join(HERE, "..", "daftar-rekaman.csv")
DEFAULT_OUT = os.path.join(HERE, "..", "audio", "voice")


def read_rows(csv_path):
    with open(csv_path, encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            text = (row.get("teks") or "").strip()
            name = (row.get("file") or "").strip()
            if not text or not name:
                continue
            if name == "correct.mp3":
                continue
            yield name, text


async def generate(name, text, voice, rate, out_dir, force):
    target = os.path.join(out_dir, name)
    if os.path.exists(target) and not force:
        print(f"skip  {name} (sudah ada)")
        return
    communicate = edge_tts.Communicate(text, voice, rate=rate)
    await communicate.save(target)
    print(f"ok    {name}  <- {text[:60]}")


async def main_async(args):
    voice = VOICES.get(args.voice.lower())
    if not voice:
        sys.exit("Voice tidak dikenal. Pilih: " + ", ".join(VOICES))
    rows = list(read_rows(args.csv))
    if not rows:
        sys.exit("Tidak ada teks di CSV. Cek kolom file & teks.")
    os.makedirs(args.out, exist_ok=True)
    print(f"Voice: {voice} | {len(rows)} file | output: {os.path.abspath(args.out)}")
    for name, text in rows:
        await generate(name, text, voice, args.rate, args.out, args.force)
        time.sleep(0.25)
    print("\nSelesai. Jangan lupa aktifkan VOICE.enabled = true di app.js.")


def main():
    parser = argparse.ArgumentParser(description="Generate suara Duolexia dengan Edge TTS")
    parser.add_argument("--voice", default="gadis", help="gadis (perempuan) atau ardi (laki-laki)")
    parser.add_argument("--rate", default="-8%", help="tempo, contoh -8%% atau +0%%")
    parser.add_argument("--csv", default=DEFAULT_CSV, help="lokasi daftar-rekaman.csv")
    parser.add_argument("--out", default=DEFAULT_OUT, help="folder output")
    parser.add_argument("--force", action="store_true", help="timpa file yang sudah ada")
    args = parser.parse_args()
    asyncio.run(main_async(args))


if __name__ == "__main__":
    main()
