# Panduan Mengganti Suara Duolexia dengan Google AI Studio

Panduan ini dipakai kalau semua suara aplikasi ingin dibuat ulang memakai **Google AI Studio (Gemini TTS)**, lalu dipasang ke aplikasi.

---

## Ringkasan alur

1. Buka daftar teks di **`daftar-rekaman.md`**.
2. Generate satu teks per file di Google AI Studio.
3. Unduh hasilnya (WAV), ubah namanya jadi `.mp3`.
4. Taruh di folder **`audio/voice/`**.
5. Aktifkan `VOICE.enabled` di `app.js` dan naikkan versi cache di `sw.js`.
6. Uji dari tombol “Dengarkan” di aplikasi.

---

## 0. Kalau tidak ada menu “Generate Speech”

AI Studio sekarang **tidak lagi memisahkan TTS sebagai menu sendiri**. Text-to-speech dibuka dengan **memilih model TTS**, bukan lewat menu “Generate Speech”.

Coba berurutan:

1. **Buka langsung halaman speech:**
   **https://aistudio.google.com/generate-speech**

2. **Lewat pemilih model:**
   - Buka https://aistudio.google.com
   - Klik nama model di bagian atas (mis. “Gemini …”)
   - Ketik **TTS** atau **Speech** di pencarian model
   - Pilih **Gemini 3.8 Flash TTS** atau **Gemini 2.5 Flash Preview TTS**
   - Setelah model TTS aktif, kolom output berubah menjadi audio.

3. **URL langsung dengan model:**
   `https://aistudio.google.com?model=gemini-2.5-flash-preview-tts`
   atau
   `https://aistudio.google.com?model=gemini-3.8-flash-tts`

4. **Menu “Generate media” / “Create”:**
   Di beberapa akun, TTS ada di tab **Generate media → Audio / Speech**.

5. **Kalau muncul error 403 / “account must be verified”:**
   - Buka **https://aistudio.google.com/verify-account**
   - Selesaikan verifikasi, lalu muat ulang AI Studio.
   - Coba lagi satu kali; kalau masih 403, gunakan alternatif di bawah.

6. **Kalau tetap tidak ada:** gunakan salah satu alternatif:
   - **Edge TTS** (gratis, tanpa API key, langsung MP3, suara Indonesia) → lihat `tools/README.md`
   - **Gemini API** lewat Python/Colab (butuh API key) → `tools/voice_gemini.py`
   - **Google Cloud TTS / Vertex AI** (Chirp 3 HD, suara Indonesia)

---

## 1. Siapkan teksnya

- Semua teks ada di **`daftar-rekaman.md`** (versi tabel juga ada di `daftar-rekaman.csv`).
- **Satu file = satu teks.** Jangan menggabungkan beberapa soal dalam satu generate, supaya mudah dipotong dan dinamai.
- Pakai kolom **“Teks yang dibaca”**, bukan “Teks tampil di layar”. Kolom itu sudah berisi versi yang enak diucapkan (mis. `say: 'Pilih huruf yang berbunyi em.'` untuk teks layar `/m/`).
- Jangan menambahkan kalimat seperti “Soal nomor satu” kecuali memang ingin terdengar di audio.

Jumlah file saat ini:

| Jenis | Jumlah |
|---|---|
| Suara antarmuka (`welcome`, `peta`, `salah`, `buka-level`) | 4 |
| Pembuka level (`intro-1` … `intro-6`) | 6 |
| Soal (`q-<ID>.mp3`) | 30 |
| Bacaan cerita (`story-<ID>.mp3`) | 5 |
| **Total** | **45** |

`correct.mp3` sudah ada di folder aplikasi dan dipakai untuk bunyi jawaban benar, jadi tidak perlu dibuat ulang kecuali ingin menggantinya.

---

## 2. Generate di Google AI Studio

1. Buka **https://aistudio.google.com/generate-speech** (atau pilih model TTS seperti langkah 0).
2. Pilih model TTS: **Gemini 3.8 Flash TTS** atau **Gemini 2.5 Flash Preview TTS** (single speaker).
3. Tempel **satu teks** dari `daftar-rekaman.md` ke kolom teks.
4. Pilih suara (voice). Beberapa yang enak untuk anak:
   - Perempuan: **Kore**, **Leda**, **Aoede**
   - Laki-laki: **Puck**, **Charon**
   Coba 1–2 voice dulu, dengarkan satu soal, baru lanjut semuanya agar konsisten.
5. Bahasa: pilih **Indonesian** bila tersedia. Kalau tidak ada, teks Indonesia tetap dibaca, tetapi cek pelafalannya.
6. Kalau ada kolom **style / instruksi gaya**, isi dengan:

   > Bacakan dengan hangat dan ramah, tempo lambat dan jelas, untuk anak usia 6–8 tahun.

   Jangan menaruh instruksi gaya di kolom teks, karena bisa ikut terbaca.
7. Klik **Generate**, putar hasilnya, lalu **Download** (biasanya WAV).

> Catatan: hasil TTS Google dapat mengandung watermark SynthID yang tidak terdengar. Itu normal dan tidak mengganggu aplikasi.

---

## 3. Ubah nama dan format file

Aplikasi mencari file **MP3** dengan nama persis dari daftar, misalnya `q-PH01.mp3`, `intro-3.mp3`, `salah.mp3`.

### Cara A — konversi ke MP3 (disarankan)

Dengan **ffmpeg** (satu perintah untuk satu file):

```bash
ffmpeg -i hasil.wav -codec:a libmp3lame -b:a 128k -ar 44100 -ac 1 q-PH01.mp3
```

Atau lewat **Audacity**: buka WAV → File → Export → Export as MP3 → pilih 128 kbps, mono.

Atau pakai converter online (cari “WAV to MP3”), lalu unduh hasilnya.

### Cara B — tetap pakai WAV

Ubah satu baris di `app.js`:

```js
var audio = new Audio(VOICE.base + name + '.mp3');
```

menjadi:

```js
var audio = new Audio(VOICE.base + name + '.wav');
```

Lalu simpan semua file sebagai `.wav`. Cara ini lebih cepat, tapi file lebih besar.

### Aturan penamaan

- Huruf kecil semua, pakai tanda hubung, tanpa spasi.
- Contoh benar: `q-PH01.mp3`, `story-PC01.mp3`, `intro-6.mp3`.
- Contoh salah: `Q-PH01.mp3`, `q ph01.mp3`, `q-PH01 (1).mp3`.

---

## 4. Taruh di folder aplikasi

Letakkan semua file di:

```
duolexia/audio/voice/
```

Contoh isi folder setelah selesai:

```
audio/voice/
├── welcome.mp3
├── peta.mp3
├── salah.mp3
├── buka-level.mp3
├── intro-1.mp3 … intro-6.mp3
├── q-PH01.mp3 … q-PC06.mp3
└── story-PC01.mp3 … story-PC06.mp3
```

File lama dengan nama sama akan tertimpa — itu memang yang diinginkan.

---

## 5. Aktifkan di aplikasi

### a. Nyalakan mode rekaman

Buka **`app.js`**, cari baris:

```js
var VOICE = { enabled: false, base: 'audio/voice/' };
```

Ubah `false` menjadi `true`:

```js
var VOICE = { enabled: true, base: 'audio/voice/' };
```

### b. Naikkan versi cache

Buka **`sw.js`**, ubah:

```js
const CACHE = 'duolexia-v12';
const RUNTIME = 'duolexia-runtime-v12';
```

menjadi versi berikutnya, misalnya:

```js
const CACHE = 'duolexia-v13';
const RUNTIME = 'duolexia-runtime-v13';
```

Ini penting: tanpa menaikkan versi, service worker bisa tetap memutar file lama dari cache.

### c. Muat ulang

- Di browser: **Ctrl + Shift + R**.
- Di HP/PWA: tutup aplikasi dari daftar aplikasi, buka lagi. Kalau masih lama: hapus data situs / install ulang PWA.

---

## 6. Uji satu per satu

| Yang dites | Cara | File yang harus terdengar |
|---|---|---|
| Login | tombol speaker di kanan atas | `welcome.mp3` |
| Peta | tombol speaker di header | `peta.mp3` |
| Masuk level | tekan “Mulai” | `intro-<level>.mp3` |
| Soal | tombol speaker di kartu soal | `q-<ID>.mp3` |
| Jawaban salah | pilih jawaban salah → Periksa | `salah.mp3` |
| Jawaban benar | pilih jawaban benar → Periksa | `correct.mp3` (bunyi, bukan suara) |
| Level selesai | selesaikan semua soal | `buka-level.mp3` |
| Bacaan Level 6 | tombol dengar di kartu bacaan | `story-<ID>.mp3` |

Kalau sebuah file belum ada:

- `q-`, `welcome`, `peta`, dan `story` → otomatis memakai TTS perangkat.
- `intro`, `salah`, dan `buka-level` → tidak ada suara (karena tidak punya teks cadangan).

Jadi minimal generate `q-`, `welcome`, `peta`, `salah`, `buka-level`, dan `intro-1…6` agar semua tombol berbunyi.

---

## 7. Kalau ada masalah

| Gejala | Penyebab | Solusi |
|---|---|---|
| Menu TTS tidak ada | UI AI Studio berubah | Buka `aistudio.google.com/generate-speech` atau pilih model TTS |
| Error 403 / minta verifikasi | Akun belum terverifikasi | Verifikasi di `aistudio.google.com/verify-account` |
| Tidak ada suara sama sekali | `VOICE.enabled` masih `false` | Ubah ke `true`, simpan, muat ulang |
| Masih terdengar suara lama | Cache service worker | Naikkan versi `CACHE` di `sw.js`, muat ulang |
| Suara TTS, bukan file | Nama file tidak sama / salah folder | Cek nama persis dan lokasi `audio/voice/` |
| Suara terpotong di awal/akhir | Hasil generate terlalu mepet | Potong/tambah jeda 0,2–0,3 detik di Audacity |
| Volume tidak rata | Beberapa file beda keras | Normalisasi volume semua file di Audacity (Effect → Normalize) |
| Pelafalan aneh | Voice terlalu cepat / bahasa salah | Ganti voice, turunkan tempo, tulis angka sebagai kata |
| Bunyi “correct” dobel | `correct.mp3` dan suara benar lain | Hanya `correct.mp3` yang dipakai untuk jawaban benar |

---

## 8. Tips agar hasilnya konsisten

- Pakai **satu voice** untuk semua file.
- Dengarkan 3 file pertama sebelum generate 40 file sisanya.
- Pertahankan tempo yang sama; jangan campur voice cepat dan lambat.
- Tulis angka sebagai kata bila perlu: `"6"` → `"enam"`; simbol `/m/` → `"em"`.
- Nama aplikasi dibaca **“Duo-LEK-sia”**.
- Simpan WAV asli di folder terpisah sebagai master, dan MP3 di `audio/voice/`.
- Jangan tambahkan musik latar; aplikasi butuh suara jernih.

---

## 9. Kalau soal berubah lagi

1. Perbarui `daftar-rekaman.md` (tambah/hapus baris sesuai soal baru).
2. Generate ulang hanya file `q-<ID>` yang berubah.
3. ID baru berarti nama file baru; hapus file lama yang sudah tidak dipakai.
4. Naikkan lagi versi cache di `sw.js` setiap kali mengganti isi file suara.
