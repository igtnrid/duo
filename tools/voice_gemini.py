#!/usr/bin/env python
"""Generate semua suara Duolexia memakai Gemini TTS (butuh GEMINI_API_KEY).

Contoh:
    pip install google-genai
    set GEMINI_API_KEY=...        (Windows CMD)
    $env:GEMINI_API_KEY="..."     (PowerShell)
    python voice_gemini.py
    python voice_gemini.py --voice Puck
"""

import argparse
import csv
import os
import shutil
import subprocess
import sys
import time
import wave

try:
    from google import genai
    from google.genai import types
except ImportError:
    sys.exit("google-genai belum terpasang. Jalankan: pip install google-genai")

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
            base = os.path.splitext(name)[0]
            yield base + ".wav", text


def pcm_to_wav(path, pcm, channels=1, rate=24000, sample_width=2):
    with wave.open(path, "wb") as wf:
        wf.setnchannels(channels)
        wf.setsampwidth(sample_width)
        wf.setframerate(rate)
        wf.writeframes(pcm)


def wav_to_mp3(wav_path):
    mp3_path = os.path.splitext(wav_path)[0] + ".mp3"
    if not shutil.which("ffmpeg"):
        return None
    try:
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", wav_path,
             "-codec:a", "libmp3lame", "-b:a", "128k", "-ar", "44100", "-ac", "1", mp3_path],
            check=True,
        )
        os.remove(wav_path)
        return mp3_path
    except subprocess.CalledProcessError:
        return None


def main():
    parser = argparse.ArgumentParser(description="Generate suara Duolexia dengan Gemini TTS")
    parser.add_argument("--voice", default="Kore", help="contoh: Kore, Leda, Aoede, Puck, Charon")
    parser.add_argument("--model", default="gemini-2.5-flash-preview-tts",
                        help="model TTS, mis. gemini-2.5-flash-preview-tts")
    parser.add_argument("--csv", default=DEFAULT_CSV, help="lokasi daftar-rekaman.csv")
    parser.add_argument("--out", default=DEFAULT_OUT, help="folder output")
    parser.add_argument("--force", action="store_true", help="timpa file yang sudah ada")
    args = parser.parse_args()

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        sys.exit("GEMINI_API_KEY belum diisi. Buat di https://aistudio.google.com/apikey")

    client = genai.Client(api_key=api_key)
    rows = list(read_rows(args.csv))
    if not rows:
        sys.exit("Tidak ada teks di CSV.")
    os.makedirs(args.out, exist_ok=True)

    ffmpeg_ok = bool(shutil.which("ffmpeg"))
    print(f"Model: {args.model} | Voice: {args.voice} | {len(rows)} file")
    if not ffmpeg_ok:
        print("PERINGATAN: ffmpeg tidak ditemukan, hasil disimpan sebagai .wav")
        print("Ubah app.js ke '.wav' atau install ffmpeg lalu konversi manual.\n")

    config = types.GenerateContentConfig(
        response_modalities=["AUDIO"],
        speech_config=types.SpeechConfig(
            voice_config=types.VoiceConfig(
                prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=args.voice)
            )
        ),
    )

    for name, text in rows:
        wav_name = name
        target_wav = os.path.join(args.out, wav_name)
        target_mp3 = os.path.splitext(target_wav)[0] + ".mp3"
        if (os.path.exists(target_mp3) or os.path.exists(target_wav)) and not args.force:
            print(f"skip  {os.path.basename(target_mp3)} (sudah ada)")
            continue
        try:
            response = client.models.generate_content(
                model=args.model, contents=text, config=config
            )
            part = response.candidates[0].content.parts[0]
            pcm = part.inline_data.data
            pcm_to_wav(target_wav, pcm)
            final = wav_to_mp3(target_wav)
            print(f"ok    {os.path.basename(final or target_wav)}  <- {text[:55]}")
        except Exception as exc:
            print(f"GAGAL {os.path.basename(target_mp3)}: {exc}")
        time.sleep(0.6)

    print("\nSelesai. Aktifkan VOICE.enabled = true di app.js, lalu naikkan cache di sw.js.")


if __name__ == "__main__":
    main()
