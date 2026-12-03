# Daftar Soal & Naskah Rekaman Suara — Duolexia

Dokumen ini berisi semua teks yang perlu direkam untuk aplikasi, disesuaikan dengan rancangan 6 modul dan 30 soal.

## Cara pakai

1. Rekam file sesuai nama di tabel, simpan sebagai **MP3** di folder `audio/voice/`.
2. Buka `app.js`, ubah baris berikut menjadi `true`:

```js
var VOICE = { enabled: true, base: 'audio/voice/' };
```
3. Muat ulang aplikasi. Jika file belum ada, aplikasi otomatis memakai suara TTS bawaan perangkat.

**Spesifikasi rekaman:** mono, 44.1 kHz, MP3 128 kbps, tanpa musik latar, jeda ±0,3 detik di awal/akhir, volume rata.

## Prioritas

| Prioritas | Jumlah | File |
|---|---|---|
| Wajib | 5 | Suara antarmuka (`welcome`, `peta`, `benar`, `salah`, `buka-level`) |
| Wajib | 6 | Pembuka modul (`intro-1.mp3` s.d. `intro-6.mp3`) |
| Wajib | 30 | Pertanyaan / kata audio tiap soal (`q-<ID>.mp3`) |
| Wajib | 5 | Bacaan mini cerita Modul 6 (`story-PC01.mp3` s.d. `story-PC05.mp3`) |

## Suara antarmuka

| File | Teks yang dibaca | Kapan diputar |
|---|---|---|
| `welcome.mp3` | Halo, selamat datang! Tulis namamu, pilih usia, lalu pilih avatar. | Layar login |
| `peta.mp3` | Halo, selamat datang! Pilih modul untuk mulai belajar. | Tombol dengar di Peta |
| `benar.mp3` | Hebat! Jawabanmu benar. | Setiap jawaban benar |
| `salah.mp3` | Hampir! Coba lagi, ya. | Setiap jawaban belum tepat |
| `buka-level.mp3` | Selamat! Modul baru terbuka. | Setelah animasi peta selesai |

## Modul 1 — Petualangan Huruf

Pembuka modul: **`intro-1.mp3`** — “Modul 1. Petualangan Huruf.”

| No | File | Aktivitas | Teks / audio soal | Kunci |
|---|---|---|---|---|
| 1 | `q-PH01.mp3` | Memilih huruf | Pilih huruf yang berbunyi /m/. | M |
| 2 | `q-PH02.mp3` | Membedakan huruf | Pilih huruf yang sama dengan contoh b. | b |
| 3 | `q-PH03.mp3` | Mencocokkan | Cocokkan huruf M dengan gambar benda yang diawali bunyi /m/. | Meja |
| 4 | `q-PH04.mp3` | Mengenali huruf | Huruf apakah yang ditunjukkan? | S |
| 5 | `q-PH05.mp3` | Memilih bunyi | /a/ | A |

## Modul 2 — Detektif Bunyi

Pembuka modul: **`intro-2.mp3`** — “Modul 2. Detektif Bunyi.”

| No | File | Aktivitas | Teks / audio soal | Kunci |
|---|---|---|---|---|
| 6 | `q-DB01.mp3` | Mengenali bunyi awal | bola | /b/ |
| 7 | `q-DB02.mp3` | Mengenali bunyi akhir | ikan | /n/ |
| 8 | `q-DB03.mp3` | Mengidentifikasi bunyi | Kata mana yang diawali bunyi /s/? | Sapi |
| 9 | `q-DB04.mp3` | Mengelompokkan bunyi | Kelompokkan kata mata, meja, dan bola berdasarkan bunyi awal. | /m/: mata, meja; /b/: bola |
| 10 | `q-DB05.mp3` | Memisahkan bunyi | sapi | /s/ /a/ /p/ /i/ |

## Modul 3 — Kereta Suku Kata

Pembuka modul: **`intro-3.mp3`** — “Modul 3. Kereta Suku Kata.”

| No | File | Aktivitas | Teks / audio soal | Kunci |
|---|---|---|---|---|
| 11 | `q-KS01.mp3` | Menggabungkan | BA + JU = ... | BAJU |
| 12 | `q-KS02.mp3` | Menggabungkan | SA + PI = ... | SAPI |
| 13 | `q-KS03.mp3` | Memisahkan | Pisahkan kata BOLA menjadi suku kata. | BO-LA |
| 14 | `q-KS04.mp3` | Memisahkan | Pisahkan kata KELAPA menjadi suku kata. | KE-LA-PA |
| 15 | `q-KS05.mp3` | Melengkapi | BO + ... = BOLA | LA |

## Modul 4 — Laboratorium Kata

Pembuka modul: **`intro-4.mp3`** — “Modul 4. Laboratorium Kata.”

| No | File | Aktivitas | Teks / audio soal | Kunci |
|---|---|---|---|---|
| 16 | `q-LK01.mp3` | Melengkapi kata | Lengkapi kata berikut agar menjadi BAJU. | A |
| 17 | `q-LK02.mp3` | Menyusun huruf | Susun huruf A-M-T-A menjadi kata. | MATA |
| 18 | `q-LK03.mp3` | Mencocokkan | Cocokkan kata KUCING dengan gambarnya. | Kucing |
| 19 | `q-LK04.mp3` | Memilih kata | Pilih kata yang sesuai dengan gambar bola. | BOLA |
| 20 | `q-LK05.mp3` | Membedakan kata | Mana penulisan yang benar: SAPI atau SAPPI? | SAPI |

## Modul 5 — Dunia Membaca

Pembuka modul: **`intro-5.mp3`** — “Modul 5. Dunia Membaca.”

| No | File | Aktivitas | Teks / audio soal | Kunci |
|---|---|---|---|---|
| 21 | `q-DM01.mp3` | Membaca kata | BUKU | BUKU |
| 22 | `q-DM02.mp3` | Membaca kata | SEPEDA | SEPEDA |
| 23 | `q-DM03.mp3` | Membaca kalimat | Ibu memasak nasi. | Ibu memasak nasi. |
| 24 | `q-DM04.mp3` | Melengkapi kalimat | Ayah membaca titik-titik. | Buku |
| 25 | `q-DM05.mp3` | Memilih kalimat | Pilih kalimat yang sesuai dengan gambar. | Anak sedang makan. |

## Modul 6 — Petualangan Cerita

Pembuka modul: **`intro-6.mp3`** — “Modul 6. Petualangan Cerita.”

| No | File | Bacaan (`story-<ID>.mp3`) | Pertanyaan (`q-<ID>.mp3`) | Kunci |
|---|---|---|---|---|
| 26 | `PC01` | Rina membawa payung. | Rina membawa payung. Apa yang dibawa Rina? | Payung |
| 27 | `PC02` | Budi pergi ke sekolah pada pagi hari. | Budi pergi ke sekolah pada pagi hari. Kapan Budi pergi ke sekolah? | Pagi hari |
| 28 | `PC03` | Dina bangun tidur, mandi, lalu sarapan. | Dina bangun tidur, mandi, lalu sarapan. Apa yang dilakukan Dina setelah mandi? | Sarapan |
| 29 | `PC04` | Mimi adalah kucing milik Adi. Mimi suka makan ikan. | Mimi adalah kucing milik Adi. Mimi suka makan ikan. Apa makanan kesukaan Mimi? | Ikan |
| 30 | `PC05` | Hari ini hujan. Siti menggunakan payung saat pergi ke sekolah. | Hari ini hujan. Siti menggunakan payung saat pergi ke sekolah. Mengapa Siti menggunakan payung? | Karena hujan |

## Total file

- Wajib: 5 antarmuka + 6 intro modul + 30 soal + 5 bacaan cerita = **46 file**
