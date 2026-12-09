# Panduan Soal Duolexia

Semua soal ada di **`app.js`**. Panduan ini menjelaskan bagian mana yang mengatur soal, arti tiap isian, cara mengganti/menghapus gambar, dan cara menambah atau menghapus soal.

---

## 1. Peta kode

| Bagian | Lokasi di `app.js` |
|---|---|
| Kumpulan gambar soal (`ARTS`) | baris ±19–95 |
| Data semua level & soal (`MODULES`) | baris ±96–512 |
| Menampilkan gambar soal | `renderQuestionVisual()` ±1581 |
| Menampilkan pilihan jawaban | `renderChoiceBody()` ±1693 |
| Menampilkan soal susun | `renderArrangeBody()` ±1611 |
| Menampilkan soal kelompok | `renderGroupBody()` ±1640 |
| Memilih jenis tampilan | `renderOptionsArea()` ±1711 |
| Mengatur tombol Periksa | `syncCheckButton()` ±1734 |
| Menampilkan satu soal | `renderQuestion()` ±1760 |
| Menyimpan pilihan | `selectOption()` ±1825 |
| Menilai jawaban | `isAnswerCorrect()` ±1842 |
| Proses Periksa + bintang | `checkAnswer()` ±1858 |
| Kartu benar/salah | `showSheet()` ±1935 |

CSS gambar:
- `.prompt-badge` ±1418
- `.art-box` ±1435 (gambar soal, 96×96)
- `.option-art` ±1534 (gambar pilihan, 56×56)

---

## 2. Struktur level

```js
var MODULES = [
  {
    n: 1,
    title: 'Petualangan Huruf',
    sub: 'Huruf & bunyi',
    icon: 'abc',
    questions: [
      { id: 'PH01', ... },
      { id: 'PH02', ... }
    ]
  },
  { n: 2, ... }
];
```

| Isian level | Fungsi |
|---|---|
| `n` | Nomor level (1–6) |
| `title` | Nama level di peta dan kartu level |
| `sub` | Subjudul kecil |
| `icon` | Ikon cadangan |
| `questions` | Daftar soal |

Jumlah soal dihitung otomatis dari `questions.length`, jadi menambah/menghapus soal langsung mengubah progress “Soal 3 dari 5”.

> Level masih 6 dan peta punya 6 simpul. Menambah level ke-7 tidak cukup hanya menambah `MODULES`; peta, `MAP_NODES`, dan `LEVEL_LOGOS` juga harus diubah.

---

## 3. Isian soal (semua tipe)

Contoh soal pilihan:

```js
{
  id: 'PH01',
  activity: 'Memilih huruf',
  type: 'choice',
  text: 'Pilih huruf yang berbunyi /m/.',
  say: 'Pilih huruf yang berbunyi em.',
  promptBadge: 'M',
  options: [{ label: 'M' }, { label: 'S' }, { label: 'B' }],
  answer: 'M',
  hint: 'Bunyi /m/ berasal dari huruf M, seperti pada kata mata.',
  explain: 'Benar! Huruf M berbunyi /m/.'
}
```

| Isian | Wajib | Arti |
|---|---|---|
| `id` | Ya | Unik. Dipakai untuk nama audio `q-<ID>.mp3` dan daftar rekaman |
| `activity` | Tidak | Label kecil di atas soal |
| `type` | Ya | `choice`, `arrange`, `group`, atau `read` |
| `text` | Ya | Pertanyaan yang tampil di layar |
| `say` | Tidak | Teks yang dibacakan TTS. Kalau ada file `q-ID.mp3`, file itu yang diputar |
| `options` | Ya (choice) | Daftar pilihan; boleh string atau `{ label, art }` |
| `answer` | Ya (choice/arrange) | Harus **sama persis** dengan salah satu label |
| `hint` | Tidak | Muncul di kartu “Hampir!” saat salah |
| `explain` | Tidak | Muncul di kartu “Hebat!” saat benar |
| `promptBadge` | Tidak | Huruf/kata besar di kartu soal, mis. `'b'` atau `'KUCING'` |
| `art` | Tidak | Nama gambar di `ARTS` untuk gambar soal |
| `story` | Tidak | Bacaan yang tampil di kotak cerita (Level 6) |
| `readText` | Ya (read) | Kata/kalimat yang dipecah menjadi tombol kata |
| `tiles` | Ya (arrange) | Kepingan yang disusun |
| `joiner` | Tidak | Pemisah saat jawaban susun digabung (default `''`) |
| `buckets` | Ya (group) | Daftar kelompok `{ id, label }` |
| `items` | Ya (group) | Daftar kata `{ id, label, bucket }` |

---

## 4. Empat tipe soal

### a. `choice` — pilih satu jawaban

```js
type: 'choice',
options: [
  { label: 'Meja', art: 'meja' },
  { label: 'Bola', art: 'bola' },
  { label: 'Sapi', art: 'sapi' }
],
answer: 'Meja'
```

- Boleh 2 pilihan atau lebih.
- `answer` harus sama dengan salah satu `label`.
- Pilihan bisa berupa string: `options: ['SAPI', 'SAPPI']`.

### b. `arrange` — susun kepingan

```js
type: 'arrange',
tiles: ['/p/', '/s/', '/i/', '/a/'],
joiner: ' ',
answer: '/s/ /a/ /p/ /i/'
```

Jawaban dianggap benar kalau kepingan yang disusun, digabung dengan `joiner`, sama persis dengan `answer`.

### c. `group` — kelompokkan kata

```js
type: 'group',
buckets: [
  { id: 'm', label: 'Bunyi awal /m/' },
  { id: 'b', label: 'Bunyi awal /b/' }
],
items: [
  { id: 'mata', label: 'mata', bucket: 'm' },
  { id: 'meja', label: 'meja', bucket: 'm' },
  { id: 'bola', label: 'bola', bucket: 'b' }
]
```

Semua `items` harus diletakkan; benar kalau setiap `item.bucket` sama dengan pilihan anak.

### d. `read` — baca kata/kalimat

```js
type: 'read',
text: 'Bacalah kata di bawah ini.',
readText: 'BUKU',
say: 'buku',
art: 'buku',
answer: 'BUKU'
```

- `readText` dipecah per spasi menjadi tombol kata; anak bisa mengetuk tiap kata untuk mendengar.
- Tipe ini **selalu dianggap benar**; `answer` hanya disimpan sebagai data.
- Tombol berubah menjadi “Sudah saya baca”.

---

## 5. Alur tampilan soal

1. `openModule()` memulai sesi dan memanggil `renderQuestion()`.
2. `renderQuestion()` mengisi:
   - judul modul,
   - “Soal X dari Y”,
   - label aktivitas,
   - teks soal (`q.text`),
   - gambar/badge (`renderQuestionVisual`),
   - kotak cerita (`q.story`),
   - pilihan jawaban (`renderOptionsArea`).
3. `renderOptionsArea()` memilih:
   - `read` → menyembunyikan pilihan,
   - `arrange` → `renderArrangeBody`,
   - `group` → `renderGroupBody`,
   - selain itu → `renderChoiceBody`.
4. Anak memilih; `selectOption()` menyimpan **label** (bukan nomor).
5. `checkAnswer()` memanggil `isAnswerCorrect()`.
6. Benar → `showSheet('correct')` memakai `q.explain`, bintang +2 (atau +1 kalau sudah pernah salah).
7. Salah → `showSheet('retry')` memakai `q.hint`; anak bisa “Coba lagi”.
8. `nextQuestion()` mereset jawaban dan lanjut; kalau habis, `finishSession()`.

---

## 6. Soal bergambar

Ada **dua tempat** gambar dipakai:

### a. Gambar soal (di atas pertanyaan)

```js
{
  id: 'LK04',
  text: 'Pilih kata yang sesuai dengan gambar.',
  art: 'bola',
  options: [{ label: 'BOLA' }, { label: 'BULA' }, { label: 'BATA' }],
  answer: 'BOLA'
}
```

`art: 'bola'` mengambil `ARTS.bola` dan menampilkannya di kotak 96×96.

### b. Gambar di pilihan jawaban

```js
options: [
  { label: 'Kucing', art: 'kucing' },
  { label: 'Bola', art: 'bola' },
  { label: 'Ikan', art: 'ikan' }
]
```

Gambar tampil 56×56 di atas tulisan pilihan.

### c. `ARTS` — kumpulan gambar

Di baris ±19:

```js
var ARTS = {
  meja:
    '<svg viewBox="0 0 80 80" aria-hidden="true">' +
    '...' +
    '</svg>',
  bola:
    '<svg viewBox="0 0 80 80" aria-hidden="true">' +
    '...' +
    '</svg>',
  kucing: '...',
  ...
};
```

Gambar yang tersedia sekarang: `meja`, `bola`, `sapi`, `kucing`, `ikan`, `buku`, `sepeda`, `makan`.

Isi `ARTS` adalah **potongan HTML**. Paling aman berupa SVG inline, tetapi bisa juga tag `<img>`.

---

## 7. Resep mengubah soal

### A. Ganti teks / pilihan / jawaban

Cari `id` soalnya, lalu ubah:

```js
text: 'Pilih huruf yang berbunyi /m/.',
options: [{ label: 'M' }, { label: 'S' }, { label: 'B' }],
answer: 'M',
```

Kalau `answer` diubah, pastikan nilainya ada di `options`.

### B. Tambah gambar ke pilihan yang sudah ada

Dari:

```js
options: [{ label: 'Bola' }, { label: 'Buku' }]
```

menjadi:

```js
options: [
  { label: 'Bola', art: 'bola' },
  { label: 'Buku', art: 'buku' }
]
```

Pastikan `bola` dan `buku` ada di `ARTS`.

### C. Ganti gambar yang sudah ada

**Cara 1 — ganti isi `ARTS` (semua soal yang memakai gambar itu ikut berubah):**

```js
bola:
  '<svg viewBox="0 0 80 80" aria-hidden="true">' +
  '...gambar baru...' +
  '</svg>',
```

**Cara 2 — buat gambar baru, lalu arahkan soal ke gambar itu:**

```js
// di ARTS
bolaMerah:
  '<svg viewBox="0 0 80 80" aria-hidden="true">' +
  '...' +
  '</svg>',
```

```js
// di soal
options: [
  { label: 'Bola', art: 'bolaMerah' },
  ...
]
```

**Cara 3 — pakai file PNG/JPG/SVG dari folder:**

1. Simpan file, misalnya `img/soal/bola.png` (sebaiknya persegi, latar transparan, minimal 300×300).
2. Tambahkan ke `ARTS`:

```js
bolaFile:
  '<img src="img/soal/bola.png" alt="Bola" />',
```

3. Pakai di soal:

```js
{ label: 'Bola', art: 'bolaFile' }
```

CSS untuk `<img>` sudah disiapkan (`.art-box img`, `.option-art img`), jadi gambar otomatis menyesuaikan kotak.

### D. Hapus gambar, tetapi pilihan tetap ada

Hapus bagian `art` saja:

```js
// sebelum
{ label: 'Kucing', art: 'kucing' }

// sesudah
{ label: 'Kucing' }
```

Pilihan tetap muncul sebagai teks.

Kalau gambar ada di soal (bukan pilihan), hapus baris:

```js
art: 'bola',
```

### E. Hapus pilihan bergambar

Contoh soal:

```js
options: [
  { label: 'Meja', art: 'meja' },
  { label: 'Bola', art: 'bola' },
  { label: 'Sapi', art: 'sapi' }
],
answer: 'Meja'
```

Hapus satu objek, misalnya `Sapi`:

```js
options: [
  { label: 'Meja', art: 'meja' },
  { label: 'Bola', art: 'bola' }
],
answer: 'Meja'
```

Yang perlu diperhatikan:
- Sisakan minimal **2 pilihan**.
- Kalau yang dihapus adalah jawaban benar, ganti `answer` ke label yang masih ada.
- Jangan hapus koma di antara objek.

### F. Hapus gambar dari `ARTS`

Lakukan **setelah** tidak ada soal yang memakai gambar itu. Cari dulu:

```bash
art: 'kucing'
```

Kalau masih dipakai lalu `ARTS.kucing` dihapus:
- soal tidak error,
- gambar tidak muncul,
- pilihan tetap tampil sebagai teks.

Tetapi lebih rapi kalau referensinya dihapus dulu.

### G. Tambah soal baru

Copy satu blok soal, tempel di dalam `questions`, lalu:

1. Ganti `id` menjadi unik (mis. `PH06`).
2. Ubah `text`, `options`, `answer`, `hint`, `explain`.
3. Kalau perlu gambar, tambahkan `art`.
4. Simpan, jalankan `node --check app.js`.

Jumlah soal otomatis bertambah. Progress dan syarat selesai level ikut menyesuaikan.

### H. Hapus soal

Hapus seluruh objek `{ ... }` soal itu, termasuk koma pemisahnya. Contoh:

```js
questions: [
  { id: 'PH01', ... },
  { id: 'PH02', ... },
  { id: 'PH03', ... }   // hapus blok ini beserta koma sebelumnya
]
```

Jumlah soal otomatis berkurang.

### I. Ubah cerita Level 6

```js
story: 'Pagi itu langit terlihat gelap...',
```

`story` per soal akan tampil di kotak bacaan. Bisa juga `story` di level (berlaku untuk semua soal level itu).

### J. Ubah badge huruf besar

```js
promptBadge: 'b',
```

atau untuk kata:

```js
promptBadge: 'KUCING',
```

---

## 8. Audio soal

- `say` dipakai TTS kalau file audio belum ada.
- Kalau ada `audio/voice/q-<ID>.mp3`, file itu yang diputar.
- Setelah mengubah `text`/`say`, rekam ulang file dengan ID yang sama, atau hapus file lamanya.
- ID baru berarti file audio baru; tambahkan barisnya di `daftar-rekaman.md`.

---

## 9. Validasi & uji

Di `?selftest=1` ada pengecekan:

- jumlah modul harus 6,
- total soal harus **30**,
- setiap `choice` punya minimal 2 pilihan dan `answer` ada di dalamnya,
- `arrange` punya minimal 3 kepingan,
- `group` punya minimal 2 item,
- `read` punya `readText`.

Kalau Anda menambah/menghapus soal, angka **30** di pengecekan itu akan gagal (hanya saat mode uji). Ubah juga baris:

```js
check('total 30 soal sesuai PDF', ... === 30);
```

atau biarkan jika tidak memakai mode uji.

Selalu cek syntax setelah mengedit:

```bash
node --check app.js
```

---

## 10. Kesalahan umum

| Masalah | Penyebab | Perbaikan |
|---|---|---|
| Jawaban benar selalu salah | `answer` beda huruf/spasi dengan `label` | Samakan persis |
| Gambar tidak muncul | `art` salah nama / `ARTS` tidak punya key itu | Cek ejaan key |
| Soal error saat dibuka | `options` kurang dari 2 / `answer` tidak ada | Lengkapi pilihan |
| Progress aneh | `questions` kosong / `id` dobel | Pastikan tiap soal punya ID unik |
| Suara tidak berubah | File `q-ID.mp3` lama masih ada | Ganti/hapus file audio |
| Huruf gambar terpotong | SVG tidak memakai `viewBox="0 0 80 80"` | Samakan viewBox |

---

## 11. Checklist setelah mengubah soal

1. `node --check app.js`
2. Buka aplikasi → masuk level → cek soal baru.
3. Cek jawaban benar dan salah (kartu `explain`/`hint`).
4. Kalau ada gambar: cek di pilihan dan di soal.
5. Kalau mengubah teks: perbarui audio `q-ID.mp3`.
6. Naikkan versi cache di `sw.js`.
