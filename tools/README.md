# Tool Suara Duolexia

Dua skrip untuk membuat semua file suara dari `daftar-rekaman.csv`.

Panduan lengkap pemasangan suara ada di `../panduan-voice-google-ai-studio.md`.

---

## A. Edge TTS (gratis, tanpa API key, langsung MP3)

Suara Indonesia bawaan Microsoft, kualitas natural, dan hasilnya langsung `.mp3`.

1. Install Python 3.9+ dari https://python.org (centang “Add Python to PATH”).
2. Buka terminal di folder `tools`, lalu:

   ```bash
   pip install edge-tts
   ```

3. Jalankan:

   ```bash
   python voice_edge.py
   ```

   Hasil otomatis masuk ke `../audio/voice/`, menimpa file yang belum ada.

Pilihan lain:

```bash
python voice_edge.py --voice ardi      # suara laki-laki
python voice_edge.py --voice gadis --rate -10%
python voice_edge.py --force           # timpa semua file yang sudah ada
```

Suara yang tersedia di skrip: `gadis` = `id-ID-GadisNeural`, `ardi` = `id-ID-ArdiNeural`.

---

## B. Gemini TTS lewat API (butuh API key)

1. Buat API key di https://aistudio.google.com/apikey
2. Install dependensi:

   ```bash
   pip install google-genai
   ```

3. Set API key (PowerShell):

   ```powershell
   $env:GEMINI_API_KEY="API_KEY_ANDA"
   ```

4. Jalankan:

   ```bash
   python voice_gemini.py
   ```

Hasil berupa WAV lalu dikonversi ke MP3 bila `ffmpeg` terpasang. Kalau ffmpeg belum ada,
skrip menyimpan `.wav` dan Anda bisa mengonversinya belakangan (atau ubah `app.js` ke `.wav`).

Pilihan:

```bash
python voice_gemini.py --voice Puck
python voice_gemini.py --model gemini-2.5-flash-preview-tts
python voice_gemini.py --force
```

---

## Setelah file selesai

1. Buka `../app.js`, ubah:

   ```js
   var VOICE = { enabled: false, base: 'audio/voice/' };
   ```

   menjadi `enabled: true`.

2. Buka `../sw.js`, naikkan versi cache (`duolexia-v12` → `duolexia-v13`).
3. Muat ulang aplikasi.

## Catatan

- Skrip membaca kolom **teks** pada `daftar-rekaman.csv` (teks yang dibaca, bukan teks layar).
- `correct.mp3` dilewati karena itu bunyi, bukan suara.
- Kalau soal berubah, perbarui CSV dulu (atau `daftar-rekaman.md`), baru jalankan ulang.
