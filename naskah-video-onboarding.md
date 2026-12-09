# Video Onboarding Duolexia

File: `video-onboarding.mp4`
Cover: `video-onboarding-cover.png`

Spesifikasi:
- 1080 × 1920 (9:16, cocok untuk WhatsApp/TikTok/Reels/Shorts)
- Durasi 44,6 detik, 30 fps, H.264 + AAC
- Narasi bahasa Indonesia (suara perempuan)
- Musik latar lembut, tanpa teks berjalan

## Naskah narasi

> Kenalkan Duolexia, aplikasi belajar membaca untuk anak usia enam sampai delapan tahun.
> Belajar lewat enam pulau: huruf, bunyi, suku kata, kata, kalimat, dan cerita.
> Soalnya singkat, ada suara, dan umpan baliknya ramah.
> Ada Pindai Bacaan: foto buku, lalu aplikasi membacakannya.
> Pilih huruf yang nyaman: EasyReading, Arial, atau Verdana.
> Kumpulkan bintang dan buka pulau baru.
> Ayo mulai petualangan membaca bersama Duolexia!

## Urutan adegan

| Waktu | Adegan | Teks di layar |
|---|---|---|
| 0:00–0:06 | Layar login | Belajar membaca, serasa bermain |
| 0:06–0:12 | Peta pulau | Enam pulau petualangan |
| 0:12–0:18 | Soal latihan | Soal singkat, ada suaranya |
| 0:18–0:24 | Umpan balik benar | Umpan balik yang ramah |
| 0:24–0:30 | Pindai Bacaan | Pindai bacaan dengan kamera |
| 0:30–0:36 | Pengaturan huruf | Huruf nyaman untuk semua |
| 0:36–0:42 | Hadiah & bintang | Kumpulkan bintang, buka pulau baru |
| 0:42–0:45 | Penutup | Duolexia — Mulai belajar |

## Cara mengganti

Semua adegan dibuat dari tangkapan layar asli aplikasi di folder kerja `onboarding/shots/`.
Untuk memperbarui video setelah aplikasi berubah:

1. Ganti gambar di `onboarding/shots/` (nama sama).
2. Jalankan `python make_scenes.py` untuk menyusun ulang bingkai.
3. Jalankan `python build_video.py` untuk merender video.

Narasi ada di `onboarding/narasi.txt` dan `onboarding/narasi.mp3`.
