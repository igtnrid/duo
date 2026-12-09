/* =========================================================
   Duolexia â€” logika aplikasi
   ========================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     1. DATA
     --------------------------------------------------------- */
  var AVATARS = [
    { id: 1, src: 'img/avatar-1.png', alt: 'Pilihan avatar 1' },
    { id: 2, src: 'img/avatar-2.png', alt: 'Pilihan avatar 2' },
    { id: 3, src: 'img/avatar-3.png', alt: 'Pilihan avatar 3' },
    { id: 4, src: 'img/avatar-4.png', alt: 'Pilihan avatar 4' },
    { id: 5, src: 'img/avatar-5.png', alt: 'Pilihan avatar 5' },
    { id: 6, src: 'img/avatar-6.png', alt: 'Pilihan avatar 6' }
  ];

  var ARTS = {
    meja:
      '<svg viewBox="0 0 80 80" aria-hidden="true">' +
      '<rect x="10" y="26" width="60" height="10" rx="4" fill="#C47D44" stroke="#8C5226" stroke-width="2.5"/>' +
      '<rect x="16" y="36" width="8" height="30" rx="3" fill="#A66532" stroke="#8C5226" stroke-width="2.5"/>' +
      '<rect x="56" y="36" width="8" height="30" rx="3" fill="#A66532" stroke="#8C5226" stroke-width="2.5"/>' +
      '<rect x="24" y="36" width="32" height="5" rx="2" fill="#8C5226" opacity="0.28"/>' +
      '</svg>',
    bola:
      '<svg viewBox="0 0 80 80" aria-hidden="true">' +
      '<circle cx="40" cy="40" r="28" fill="#FFFFFF" stroke="#143B36" stroke-width="3"/>' +
      '<polygon points="40,26 51,34 47,47 33,47 29,34" fill="#143B36"/>' +
      '<path d="M40 26V13M51 34l13-4M47 47l8 12M33 47l-8 12M29 34l-13-4" stroke="#143B36" stroke-width="2.5" stroke-linecap="round"/>' +
      '<circle cx="40" cy="40" r="28" fill="#38BDF8" opacity="0.14"/>' +
      '</svg>',
    sapi:
      '<svg viewBox="0 0 80 80" aria-hidden="true">' +
      '<ellipse cx="22" cy="24" rx="8" ry="5" transform="rotate(-25 22 24)" fill="#F9C5D1" stroke="#143B36" stroke-width="2.5"/>' +
      '<ellipse cx="58" cy="24" rx="8" ry="5" transform="rotate(25 58 24)" fill="#F9C5D1" stroke="#143B36" stroke-width="2.5"/>' +
      '<rect x="20" y="20" width="40" height="42" rx="18" fill="#FFFFFF" stroke="#143B36" stroke-width="3"/>' +
      '<path d="M26 20c5 4 7 12 2 16-4 3-8 0-8-5 0-6 2-11 6-11z" fill="#143B36"/>' +
      '<circle cx="32" cy="36" r="3" fill="#143B36"/>' +
      '<circle cx="48" cy="36" r="3" fill="#143B36"/>' +
      '<ellipse cx="40" cy="52" rx="16" ry="11" fill="#F9C5D1" stroke="#143B36" stroke-width="2.5"/>' +
      '<circle cx="34" cy="51" r="2.2" fill="#8C4858"/>' +
      '<circle cx="46" cy="51" r="2.2" fill="#8C4858"/>' +
      '</svg>',
    kucing:
      '<svg viewBox="0 0 80 80" aria-hidden="true">' +
      '<polygon points="20,34 22,14 36,26" fill="#FFA733" stroke="#143B36" stroke-width="3" stroke-linejoin="round"/>' +
      '<polygon points="60,34 58,14 44,26" fill="#FFA733" stroke="#143B36" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="40" cy="44" r="22" fill="#FFB954" stroke="#143B36" stroke-width="3"/>' +
      '<circle cx="32" cy="41" r="3" fill="#143B36"/>' +
      '<circle cx="48" cy="41" r="3" fill="#143B36"/>' +
      '<polygon points="40,47 36,51 44,51" fill="#FF7A66"/>' +
      '<path d="M34 54q6 5 12 0M14 44h10M14 50h10M56 44h10M56 50h10" stroke="#143B36" stroke-width="2.4" stroke-linecap="round" fill="none"/>' +
      '</svg>',
    ikan:
      '<svg viewBox="0 0 80 80" aria-hidden="true">' +
      '<polygon points="56,40 70,26 70,54" fill="#FFA733" stroke="#143B36" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="36" cy="40" rx="24" ry="16" fill="#38BDF8" stroke="#143B36" stroke-width="3"/>' +
      '<path d="M36 24c4 6 4 26 0 32" stroke="#FFFFFF" stroke-width="3" fill="none" opacity="0.7"/>' +
      '<circle cx="24" cy="37" r="3.2" fill="#FFFFFF"/>' +
      '<circle cx="24" cy="37" r="1.6" fill="#143B36"/>' +
      '<path d="M16 44q5 3 9 0" stroke="#143B36" stroke-width="2.4" stroke-linecap="round" fill="none"/>' +
      '</svg>',
    buku:
      '<svg viewBox="0 0 80 80" aria-hidden="true">' +
      '<rect x="16" y="16" width="48" height="48" rx="8" fill="#4CA622" stroke="#143B36" stroke-width="3"/>' +
      '<rect x="24" y="16" width="40" height="48" rx="6" fill="#6BCB3F" stroke="#143B36" stroke-width="3"/>' +
      '<rect x="30" y="24" width="26" height="14" rx="4" fill="#FFFFFF"/>' +
      '<path d="M34 30h18M34 34h12" stroke="#143B36" stroke-width="2.2" stroke-linecap="round"/>' +
      '<rect x="24" y="54" width="38" height="8" rx="3" fill="#FFF8E1"/>' +
      '</svg>',
    sepeda:
      '<svg viewBox="0 0 80 80" aria-hidden="true">' +
      '<circle cx="22" cy="52" r="13" fill="none" stroke="#143B36" stroke-width="3.5"/>' +
      '<circle cx="58" cy="52" r="13" fill="none" stroke="#143B36" stroke-width="3.5"/>' +
      '<path d="M22 52l14-20h14l8 20M36 32l4 20h18M30 26h10M48 24h8" fill="none" stroke="#FF7A66" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="22" cy="52" r="3" fill="#143B36"/>' +
      '<circle cx="58" cy="52" r="3" fill="#143B36"/>' +
      '</svg>',
    makan:
      '<svg viewBox="0 0 80 80" aria-hidden="true">' +
      '<circle cx="40" cy="24" r="12" fill="#FAD2B4" stroke="#143B36" stroke-width="2.8"/>' +
      '<path d="M28 22c0-8 24-8 24 0" fill="#143B36"/>' +
      '<circle cx="36" cy="24" r="1.8" fill="#143B36"/>' +
      '<circle cx="44" cy="24" r="1.8" fill="#143B36"/>' +
      '<path d="M36 29q4 3 8 0" stroke="#143B36" stroke-width="2" stroke-linecap="round" fill="none"/>' +
      '<path d="M24 52c0-10 32-10 32 0" fill="#38BDF8" stroke="#143B36" stroke-width="2.8"/>' +
      '<ellipse cx="40" cy="60" rx="22" ry="9" fill="#FFFFFF" stroke="#143B36" stroke-width="2.8"/>' +
      '<circle cx="36" cy="59" r="3.5" fill="#FFA733"/>' +
      '<circle cx="44" cy="59" r="3.5" fill="#4CA622"/>' +
      '<path d="M56 38l-8 14" stroke="#143B36" stroke-width="2.8" stroke-linecap="round"/>' +
      '</svg>'
  };

  // Gambar soal asli di img/soal/ (kedelapan gambar sudah tersedia).
  var ART_FILES = {
    meja: 'img/soal/meja.png',
    bola: 'img/soal/bola.png',
    kucing: 'img/soal/kucing.png',
    ikan: 'img/soal/ikan.png',
    buku: 'img/soal/buku.png',
    makan: 'img/soal/makan.png',
    sapi: 'img/soal/sapi.png',
    sepeda: 'img/soal/sepeda.png'
  };

  Object.keys(ART_FILES).forEach(function (key) {
    ARTS[key] = '<img src="' + ART_FILES[key] + '" alt="" loading="lazy" decoding="async" />';
  });

  var MODULES = [
    {
      n: 1,
      title: 'Petualangan Huruf',
      sub: 'Huruf & bunyi',
      icon: 'abc',
      questions: [
        {
          id: 'PH01',
          activity: 'Memilih huruf',
          type: 'choice',
          text: 'Pilih huruf yang berbunyi.',
          say: 'Pilih huruf yang berbunyi em.',
          options: [{ label: 'M' }, { label: 'S' }, { label: 'B' }, { label: 'N'}],
          answer: 'M',
          hint: 'Bunyi m berasal dari huruf M, seperti pada kata mata.',
          explain: 'Benar! Huruf M berbunyi em.'
        },
        {
          id: 'PH02',
          activity: 'Membedakan huruf',
          type: 'choice',
          text: 'pilih huruf yang berbunyi.',
          say: 'Pilih huruf yang sama dengan contoh be.',
          options: [{ label: 'b' }, { label: 'd' }, { label: 'p' }, { label: 'c'}],
          answer: 'b',
          hint: 'Perhatikan arah lengkungnya: b menghadap ke kanan.',
          explain: 'Tepat! Itu adalah huruf b.'
        },
        {
          id: 'PH03',
          activity: 'Mencocokkan',
          type: 'choice',
          text: 'Cocokkan huruf M dengan gambar benda yang diawali bunyi.',
          say: 'Cocokkan huruf em dengan gambar benda yang diawali bunyi em.',
          options: [
            { label: 'Meja', art: 'meja', hideLabel: true },
            { label: 'Bola', art: 'bola', hideLabel: true },
            { label: 'Sapi', art: 'sapi', hideLabel: true }
          ],
          answer: 'Meja',
          hint: 'Ucapkan nama gambarnya: me-ja, bo-la, sa-pi.',
          explain: 'Hebat! Meja diawali huruf M dan bunyi /m/.'
        },
        {
          id: 'PH04',
          activity: 'Mengenali huruf',
          type: 'choice',
          text: 'Pilih huruf yang berbunyi.',
          say: 'pilih huruf yang berbunyi es',
          options: [{ label: 'S' }, { label: 'C' }, { label: 'Z' }],
          answer: 'S',
          hint: 'Huruf ini berkelok seperti ular dan berbunyi /s/.',
          explain: 'Benar! Huruf tersebut adalah S.'
        },
        {
          id: 'PH05',
          activity: 'Memilih bunyi',
          type: 'choice',
          text: 'Pilih huruf yang berbunyi.',
          say: 'a',
          options: [{ label: 'A' }, { label: 'I' }, { label: 'U' }],
          answer: 'A',
          hint: 'Bunyi /a/ adalah huruf vokal pertama.',
          explain: 'Tepat! Huruf A melambangkan bunyi /a/.'
        }
      ]
    },
    {
      n: 2,
      title: 'Detektif Bunyi',
      sub: 'Kesadaran fonologis',
      icon: 'graphic_eq',
      questions: [
        {
          id: 'DB01',
          activity: 'Mengenali bunyi awal',
          type: 'choice',
          text: 'Dengarkan kata ini. bunyi apa yang terdengar di awal',
          say: 'bola',
          options: [{ label: 'b' }, { label: 'm' }, { label: 's' }],
          answer: 'b',
          hint: 'Perhatikan bunyi pertama saat mengucapkan bo-la.',
          explain: 'Benar! Kata bola diawali bunyi /b/.'
        },
        {
          id: 'DB02',
          activity: 'Mengenali bunyi akhir',
          type: 'choice',
          text: 'Dengarkan kata ini. Bunyi apa yang terdengar di akhir?',
          say: 'ikan',
          options: [{ label: 'n' }, { label: 'k' }, { label: 'm' }],
          answer: 'n',
          hint: 'Dengarkan bunyi penutup pada kata i-kan.',
          explain: 'Tepat! Kata ikan diakhiri bunyi /n/.'
        },
        {
          id: 'DB03',
          activity: 'Mengidentifikasi bunyi',
          type: 'choice',
          text: 'Kata mana yang diawali bunyi /s/?',
          say: 'Kata mana yang diawali bunyi es?',
          options: [{ label: 'Sapi' }, { label: 'Mata' }, { label: 'Bola' }],
          answer: 'Sapi',
          hint: 'Ucapkan tiap kata pelan: sa-pi, ma-ta, bo-la.',
          explain: 'Benar! Sapi diawali bunyi /s/.'
        },
        {
          id: 'DB04',
          activity: 'Mengelompokkan bunyi',
          type: 'group',
          text: 'Kelompokkan kata mata, meja, dan bola berdasarkan bunyi awal.',
          say: 'Kelompokkan kata mata, meja, dan bola berdasarkan bunyi awal.',
          buckets: [
            { id: 'm', label: 'Bunyi awal /m/' },
            { id: 'b', label: 'Bunyi awal /b/' }
          ],
          items: [
            { id: 'mata', label: 'mata', bucket: 'm' },
            { id: 'meja', label: 'meja', bucket: 'm' },
            { id: 'bola', label: 'bola', bucket: 'b' }
          ],
          hint: 'Mata dan meja diawali bunyi /m/, sedangkan bola diawali bunyi /b/.',
          explain: 'Hebat! Mata dan meja di /m/, bola di /b/.'
        },
        {
          id: 'DB05',
          activity: 'Memisahkan bunyi',
          type: 'arrange',
          text: 'Dengarkan kata sapi. Susun bunyi yang menyusunnya.',
          say: 'sapi',
          tiles: ['/p/', '/s/', '/i/', '/a/'],
          joiner: ' ',
          answer: '/s/ /a/ /p/ /i/',
          hint: 'Ucapkan pelan satu per satu: /s/ - /a/ - /p/ - /i/.',
          explain: 'Tepat! Kata sapi tersusun dari /s/ /a/ /p/ /i/.'
        }
      ]
    },
    {
      n: 3,
      title: 'Kereta Suku Kata',
      sub: 'Suku kata',
      icon: 'train',
      questions: [
        {
          id: 'KS01',
          activity: 'Menggabungkan',
          type: 'choice',
          text: 'BA dengan JU = ...',
          say: 'ba ditambah ju menjadi?',
          options: [{ label: 'BAJU' }, { label: 'BOLA' }, { label: 'BUKU' }],
          answer: 'BAJU',
          hint: 'Gabungkan suku kata ba dan ju: ba-ju.',
          explain: 'Benar! BA dengan JU menjadi BAJU.'
        },
        {
          id: 'KS02',
          activity: 'Menggabungkan',
          type: 'choice',
          text: 'A dengan YAM = ...',
          say: 'a ditambah yam menjadi?',
          options: [{ label: 'AYAM' }, { label: 'YAMA' }, { label: 'MAYA' }],
          answer: 'AYAM',
          hint: 'Ucapkan berurutan: A-YAM.',
          explain: 'Tepat! A dengan YAM menjadi AYAM.'
        },
        {
          id: 'KS03',
          activity: 'Memisahkan',
          type: 'choice',
          text: 'Pisahkan kata BOLA menjadi suku kata.',
          say: 'bola',
          options: [{ label: 'BO-LA' }, { label: 'BOL-A' }, { label: 'B-OLA' }],
          answer: 'BO-LA',
          hint: 'Tepuk dua kali saat mengucapkannya: bo - la.',
          explain: 'Benar! BOLA dipisah menjadi BO-LA.'
        },
        {
          id: 'KS04',
          activity: 'Memisahkan',
          type: 'arrange',
          text: 'Pisahkan kata menjadi suku kata.',
          say: 'kelapa',
          tiles: ['LA', 'KE', 'PA'],
          joiner: '-',
          answer: 'KE-LA-PA',
          hint: 'Susun gerbong suku katanya: KE, lalu LA, lalu PA.',
          explain: 'Hebat! KELAPA terdiri dari KE-LA-PA.'
        },
        {
          id: 'KS05',
          activity: 'Melengkapi',
          type: 'choice',
          text: 'BO + ... = BOLA',
          say: 'bo ditambah titik-titik sama dengan bola.',
          options: [{ label: 'LA' }, { label: 'LU' }, { label: 'LI' }],
          answer: 'LA',
          hint: 'Bunyi akhir kata bo-la adalah la.',
          explain: 'Tepat! BO + LA = BOLA.'
        }
      ]
    },
    {
      n: 4,
      title: 'Laboratorium Kata',
      sub: 'Pola & bentuk kata',
      icon: 'science',
      questions: [
        {
          id: 'LK01',
          activity: 'Melengkapi kata',
          type: 'choice',
          text: 'Lengkapi kata berikut agar menjadi BAJU.',
          say: 'baju',
          promptBadge: 'B _ J U',
          options: [{ label: 'A' }, { label: 'I' }, { label: 'U' }],
          answer: 'A',
          hint: 'Suku kata pertama ba memakai huruf A.',
          explain: 'Benar! B-A-J-U dibaca BAJU.'
        },
        {
          id: 'LK02',
          activity: 'Menyusun huruf',
          type: 'arrange',
          text: 'Susun huruf A-M-T-A menjadi kata.',
          say: 'Susun huruf a, em, te, a menjadi kata.',
          tiles: ['A', 'M', 'T', 'A'],
          joiner: '',
          answer: 'MATA',
          hint: 'Mulai dengan huruf M, lalu A, T, A.',
          explain: 'Tepat! Hurufnya membentuk kata MATA.'
        },
        {
          id: 'LK03',
          activity: 'Mencocokkan',
          type: 'choice',
          text: 'Cocokkan kata KUCING dengan gambarnya.',
          say: 'kucing',
          promptBadge: 'KUCING',
          options: [
            { label: 'Kucing', art: 'kucing' },
            { label: 'Bola', art: 'bola' },
            { label: 'Ikan', art: 'ikan' }
          ],
          answer: 'Kucing',
          hint: 'Cari gambar hewan berkumis dan bertelinga runcing.',
          explain: 'Benar! Itu gambar kucing.'
        },
        {
          id: 'LK04',
          activity: 'Memilih kata',
          type: 'choice',
          text: 'Pilih kata yang sesuai dengan gambar.',
          say: 'Pilih kata yang sesuai dengan gambar bola.',
          art: 'bola',
          options: [{ label: 'BOLA' }, { label: 'BULA' }, { label: 'BATA' }],
          answer: 'BOLA',
          hint: 'Gambar tersebut adalah bo-la.',
          explain: 'Tepat! Kata yang sesuai adalah BOLA.'
        },
        {
          id: 'LK05',
          activity: 'Membedakan kata',
          type: 'choice',
          text: 'Mana penulisan yang benar: SAPI atau SAPPI?',
          say: 'Mana penulisan yang benar?',
          options: [{ label: 'SAPI' }, { label: 'SAPPI' }],
          answer: 'SAPI',
          hint: 'Kata sa-pi hanya memakai satu huruf P.',
          explain: 'Benar! Penulisan yang tepat adalah SAPI.'
        }
      ]
    },
    {
      n: 5,
      title: 'Dunia Membaca',
      sub: 'Kelancaran membaca',
      icon: 'menu_book',
      questions: [
        {
          id: 'DM01',
          activity: 'Membaca kata',
          type: 'read',
          text: 'Bacalah kata di bawah ini.',
          readText: 'BUKU',
          say: 'buku',
          art: 'buku',
          answer: 'BUKU',
          hint: 'Ketuk kata untuk mendengar contoh, lalu baca perlahan.',
          explain: 'Bagus sekali! Kamu sudah membaca kata BUKU.'
        },
        {
          id: 'DM02',
          activity: 'Membaca kata',
          type: 'read',
          text: 'Bacalah kata di bawah ini.',
          readText: 'SEPEDA',
          say: 'sepeda',
          art: 'sepeda',
          answer: 'SEPEDA',
          hint: 'Baca per suku kata: se-pe-da.',
          explain: 'Hebat! Kamu sudah membaca kata SEPEDA.'
        },
        {
          id: 'DM03',
          activity: 'Membaca kalimat',
          type: 'read',
          text: 'Bacalah kalimat ini dengan tenang dan jelas.',
          readText: 'Ibu memasak nasi.',
          say: 'Ibu memasak nasi.',
          answer: 'Ibu memasak nasi.',
          hint: 'Ketuk tiap kata bila perlu bantuan audio.',
          explain: 'Lancar! Kamu sudah membaca kalimatnya.'
        },
        {
          id: 'DM04',
          activity: 'Melengkapi kalimat',
          type: 'choice',
          text: 'Lengkapi kalimat: "Ayah membaca ..."',
          say: 'Ayah membaca titik-titik.',
          options: [{ label: 'Buku' }, { label: 'Meja' }, { label: 'Sepatu' }],
          answer: 'Buku',
          hint: 'Pilih benda yang bisa dibaca.',
          explain: 'Tepat! Ayah membaca buku.'
        },
        {
          id: 'DM05',
          activity: 'Memilih kalimat',
          type: 'choice',
          text: 'Pilih kalimat yang sesuai dengan gambar.',
          say: 'Pilih kalimat yang sesuai dengan gambar.',
          art: 'makan',
          options: [
            { label: 'Anak sedang makan.' },
            { label: 'Anak sedang tidur.' },
            { label: 'Anak sedang berlari.' }
          ],
          answer: 'Anak sedang makan.',
          hint: 'Lihat piring dan sendok pada gambar.',
          explain: 'Benar! Gambar menunjukkan anak sedang makan.'
        }
      ]
    },
    {
      n: 6,
      title: 'Petualangan Cerita',
      sub: 'Pemahaman bacaan',
      icon: 'auto_stories',
      questions: [
        {
          id: 'PC01',
          activity: 'Memahami kalimat',
          type: 'choice',
          story: 'Pagi itu langit terlihat gelap. Ibu mengingatkan Rina untuk membawa payung. Rina mengambil payung merah di dekat pintu. Ia berangkat ke sekolah bersama ayah. Di jalan, hujan mulai turun. Rina senang karena payungnya berguna.',
          text: 'Apa yang dibawa Rina?',
          say: 'Pagi itu langit terlihat gelap. Ibu mengingatkan Rina untuk membawa payung. Rina mengambil payung merah di dekat pintu. Ia berangkat ke sekolah bersama ayah. Di jalan, hujan mulai turun. Rina senang karena payungnya berguna.',
          options: [{ label: 'Payung' }, { label: 'Buku' }, { label: 'Bola' }, {  label: 'ibu'}],
          answer: 'Payung',
          hint: 'Lihat kata benda setelah "membawa".',
          explain: 'Benar! Rina membawa payung.'
        },
        {
          id: 'PC02',
          activity: 'Memahami cerita',
          type: 'choice',
          story: 'Setiap pagi Budi bangun pukul enam. Ia mandi dan memakai seragam. Setelah sarapan, Budi berangkat ke sekolah. Sekolah Budi tidak jauh dari rumah. Budi berjalan kaki bersama temannya, Andi. Mereka tiba sebelum bel berbunyi. Budi suka datang lebih awal agar tidak tergesa-gesa.',
          text: 'Kapan Budi pergi ke sekolah?',
          say: 'Setiap pagi Budi bangun pukul enam. Ia mandi dan memakai seragam. Setelah sarapan, Budi berangkat ke sekolah. Sekolah Budi tidak jauh dari rumah. Budi berjalan kaki bersama temannya, Andi. Mereka tiba sebelum bel berbunyi. Budi suka datang lebih awal agar tidak tergesa-gesa.',
          options: [{ label: 'Pagi hari' }, { label: 'Malam hari' }, { label: 'Sore hari' },{ label: 'besok'}],
          answer: 'Pagi hari',
          hint: 'Cari kata keterangan waktu dalam kalimat.',
          explain: 'Tepat! Budi pergi ke sekolah pada pagi hari.'
        },
        {
          id: 'PC03',
          activity: 'Mengurutkan kejadian',
          type: 'choice',
          story: 'Pagi hari Dina bangun tidur. Ia merapikan tempat tidur, lalu mandi. Setelah mandi, Dina sarapan bersama keluarga. Dina makan roti dan minum susu. Setelah sarapan, ia memakai seragam dan menyisir rambut. Kemudian Dina berangkat ke sekolah.',
          text: 'Apa yang dilakukan Dina setelah mandi?',
          say: 'Pagi hari Dina bangun tidur. Ia merapikan tempat tidur, lalu mandi. Setelah mandi, Dina sarapan bersama keluarga. Dina makan roti dan minum susu. Setelah sarapan, ia memakai seragam dan menyisir rambut. Kemudian Dina berangkat ke sekolah.',
          options: [{ label: 'Sarapan' }, { label: 'Bangun tidur' }, { label: 'Tidur lagi' }, { label: 'Pergi sekolah'}],
          answer: 'Sarapan',
          hint: 'Lihat kegiatan setelah kata "mandi".',
          explain: 'Benar! Setelah mandi, Dina sarapan.'
        },
        {
          id: 'PC04',
          activity: 'Menentukan informasi',
          type: 'choice',
          story: 'Adi memiliki kucing bernama Mimi. Mimi berwarna putih dengan bintik hitam. Adi memberi Mimi makan setiap pagi dan sore. Mimi sangat suka ikan. Saat Adi membuka kaleng ikan, Mimi langsung berlari ke dapur. Adi juga menyiapkan air minum bersih untuk Mimi. Setelah makan, Mimi biasanya tidur di dekat jendela.',
          text: 'Apa makanan kesukaan Mimi?',
          say: 'Adi memiliki kucing bernama Mimi. Mimi berwarna putih dengan bintik hitam. Adi memberi Mimi makan setiap pagi dan sore. Mimi sangat suka ikan. Saat Adi membuka kaleng ikan, Mimi langsung berlari ke dapur. Adi juga menyiapkan air minum bersih untuk Mimi. Setelah makan, Mimi biasanya tidur di dekat jendela.',
          options: [{ label: 'Ikan' }, { label: 'Nasi' }, { label: 'Roti' }, {  label: 'jendela'}],
          answer: 'Ikan',
          hint: 'Baca kalimat keempat tentang makanan Mimi.',
          explain: 'Tepat! Mimi suka makan ikan.'
        },
        {
          id: 'PC05',
          activity: 'Memahami cerita',
          type: 'choice',
          story: 'Hari itu hujan turun sejak pagi. Siti akan pergi ke sekolah. Ia melihat jalan di depan rumah basah. Siti mengambil payung kuning agar tidak kehujanan. Ia berjalan pelan-pelan karena jalan licin. Sesampai di sekolah, Siti menggantung payungnya di rak. Pakaian Siti tetap kering.',
          text: 'Mengapa Siti menggunakan payung?',
          say: 'Hari itu hujan turun sejak pagi. Siti akan pergi ke sekolah. Ia melihat jalan di depan rumah basah. Siti mengambil payung kuning agar tidak kehujanan. Ia berjalan pelan-pelan karena jalan licin. Sesampai di sekolah, Siti menggantung payungnya di rak. Pakaian Siti tetap kering.',
          options: [{ label: 'Karena hujan' }, { label: 'Karena panas' }, { label: 'Karena malam' }, {  label:'karena malu'}],
          answer: 'Karena hujan',
          hint: 'Lihat kalimat pertama pada cerita.',
          explain: 'Hebat! Siti memakai payung karena hari ini hujan.'
        }
      ]
    }
  ];

  var BADGES = [
    { title: 'Petualang Huruf', need: 1, icon: 'abc' },
    { title: 'Detektif Bunyi', need: 2, icon: 'graphic_eq' },
    { title: 'Kereta Suku Kata', need: 3, icon: 'train' },
    { title: 'Petualang Cerita', need: 6, icon: 'auto_stories' }
  ];

  var DEFAULT_STATE = {
    version: 1,
    profile: null,
    stars: 0,
    completed: 0,
    modulePoints: {},
    days: {},
    createdAt: null,
    settings: {
      scale: 'md',
      font: 'easy',
      speed: 'normal',
      autoRepeat: false,
      reduceMotion: false,
      highContrast: false,
      sfx: true
    }
  };

  var TEST_MODE = /[?&]selftest=1/.test(window.location.search);
  var STORAGE_KEY = TEST_MODE ? 'duolexia:state:test' : 'duolexia:state:v1';
  var LEGACY_KEY = 'duolexia-progress-v2';

  /* ---------------------------------------------------------
     2. UTIL
     --------------------------------------------------------- */
  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function clampInt(value, min, max, fallback) {
    var n = parseInt(value, 10);
    if (!isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function esc(text) {
    return String(text == null ? '' : text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function dayKey(date) {
    var d = date || new Date();
    var m = String(d.getMonth() + 1);
    var day = String(d.getDate());
    if (m.length < 2) m = '0' + m;
    if (day.length < 2) day = '0' + day;
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function deepCopy(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  /* ---------------------------------------------------------
     3. STATE
     --------------------------------------------------------- */
  var state = loadState();

  function loadState() {
    var base = deepCopy(DEFAULT_STATE);
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) return normalizeState(JSON.parse(raw), base);
      var legacy = window.localStorage.getItem(LEGACY_KEY);
      if (legacy) {
        var old = JSON.parse(legacy) || {};
        base.stars = clampInt(old.stars, 0, 999, 0);
        base.completed = clampInt(old.completedLevels, 0, MODULES.length, 0);
        return base;
      }
    } catch (err) {
      /* data rusak / localStorage diblokir -> mulai bersih */
    }
    return base;
  }

  function normalizeState(saved, base) {
    var s = base || deepCopy(DEFAULT_STATE);
    if (!saved || typeof saved !== 'object') return s;

    s.profile = normalizeProfile(saved.profile);
    s.stars = clampInt(saved.stars, 0, 9999, 0);
    s.completed = clampInt(saved.completed, 0, MODULES.length, 0);
    s.createdAt = typeof saved.createdAt === 'string' ? saved.createdAt : null;

    s.modulePoints = {};
    if (saved.modulePoints && typeof saved.modulePoints === 'object') {
      for (var i = 1; i <= MODULES.length; i++) {
        if (saved.modulePoints[i] != null) {
          s.modulePoints[i] = clampInt(saved.modulePoints[i], 0, 12, 0);
        }
      }
    }

    s.days = {};
    if (saved.days && typeof saved.days === 'object') {
      for (var key in saved.days) {
        if (!Object.prototype.hasOwnProperty.call(saved.days, key)) continue;
        if (/^\d{4}-\d{2}-\d{2}$/.test(key)) {
          s.days[key] = clampInt(saved.days[key], 0, 200, 0);
        }
      }
    }

    var st = saved.settings || {};
    s.settings.scale = st.scale === 'sm' || st.scale === 'lg' ? st.scale : 'md';
    s.settings.font = st.font === 'arial' || st.font === 'verdana' ? st.font : 'easy';
    s.settings.speed = st.speed === 'slow' ? 'slow' : 'normal';
    s.settings.autoRepeat = !!st.autoRepeat;
    s.settings.reduceMotion = !!st.reduceMotion;
    s.settings.highContrast = !!st.highContrast;
    s.settings.sfx = st.sfx !== false;
    return s;
  }

  function normalizeProfile(profile) {
    if (!profile || typeof profile !== 'object') return null;
    var name = typeof profile.name === 'string' ? profile.name.trim().slice(0, 20) : '';
    if (!name) return null;
    var value = clampInt(profile.value, 1, 99, 7);
    /* Profil lama memakai mode kelas 1/2 SD; ubah ke perkiraan usia. */
    if (profile.mode === 'kelas') value = clampInt(profile.value, 1, 2, 1) + 5;
    return {
      name: name,
      mode: 'usia',
      value: value,
      avatar: clampInt(profile.avatar, 1, AVATARS.length, 1)
    };
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      toast('Penyimpanan penuh. Progres mungkin tidak tersimpan.');
    }
  }

  /* ---------------------------------------------------------
     4. AUDIO
     --------------------------------------------------------- */
  var voices = [];
  var hasGesture = false;
  var audioCtx = null;
  var currentAudio = null;
  var voiceEl = null;
  var sfxEl = null;
  var audioUnlocked = false;
  var SILENT_SRC = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAABErAAABAAgAZGF0YQAAAAA=';

  function ensureAudioEl(kind) {
    var el = kind === 'sfx' ? sfxEl : voiceEl;
    if (el) return el;
    el = new Audio();
    el.preload = 'auto';
    el.setAttribute('playsinline', '');
    el.setAttribute('webkit-playsinline', '');
    el.style.position = 'absolute';
    el.style.width = '1px';
    el.style.height = '1px';
    el.style.opacity = '0';
    el.style.pointerEvents = 'none';
    document.body.appendChild(el);
    if (kind === 'sfx') sfxEl = el;
    else voiceEl = el;
    return el;
  }

  function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    try {
      var el = ensureAudioEl('voice');
      el.muted = true;
      el.src = SILENT_SRC;
      var started = el.play();
      if (started && started.then) {
        started.then(function () {
          el.pause();
          el.muted = false;
          el.removeAttribute('src');
        }).catch(function () {
          el.muted = false;
        });
      }
    } catch (err) {
      /* abaikan */
    }
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx && !audioCtx) {
        audioCtx = new Ctx();
        if (audioCtx.state === 'suspended') audioCtx.resume();
      }
    } catch (err2) {
      /* abaikan */
    }
  }

  /* Rekaman suara: ubah enabled menjadi true setelah file audio/voice/ terisi. */
  var VOICE = { enabled: true, base: 'audio/voice/' };

  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    try {
      voices = window.speechSynthesis.getVoices() || [];
    } catch (err) {
      voices = [];
    }
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
  }

  function pickVoice() {
    for (var i = 0; i < voices.length; i++) {
      if (voices[i].lang && voices[i].lang.toLowerCase().indexOf('id') === 0) return voices[i];
    }
    return null;
  }

  function stopVoice() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (err) {
        /* abaikan */
      }
      currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (err) {
        /* abaikan */
      }
    }
  }

  function speak(text, slow) {
    if (!text) return;
    if (!('speechSynthesis' in window)) {
      toast('Suara belum tersedia di perangkat ini.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      var utter = new window.SpeechSynthesisUtterance(String(text));
      utter.lang = 'id-ID';
      utter.rate = slow || state.settings.speed === 'slow' ? 0.72 : 0.94;
      utter.pitch = 1.04;
      var voice = pickVoice();
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
    } catch (err) {
      /* diamkan: audio bukan fitur wajib */
    }
  }

  function playVoice(name, fallbackText) {
    stopVoice();
    if (!VOICE.enabled || !name) {
      if (fallbackText) speak(fallbackText);
      return;
    }
    try {
      var audio = ensureAudioEl('voice');
      audio.muted = false;
      audio.onerror = null;
      audio.onended = null;
      audio.src = VOICE.base + name + '.mp3';
      audio.load();
      currentAudio = audio;

      var didFallback = false;
      var fallback = function () {
        if (didFallback) return;
        didFallback = true;
        if (currentAudio === audio) currentAudio = null;
        if (fallbackText) speak(fallbackText);
      };

      audio.onerror = fallback;
      audio.onended = function () {
        if (currentAudio === audio) currentAudio = null;
      };

      var playing = audio.play();
      if (playing && playing.catch) playing.catch(fallback);
    } catch (err) {
      currentAudio = null;
      if (fallbackText) speak(fallbackText);
    }
  }

  function playCorrectSound() {
    if (!state.settings.sfx) return;
    try {
      var el = ensureAudioEl('sfx');
      el.pause();
      el.src = 'correct.mp3';
      el.load();
      el.volume = 1;
      var played = el.play();
      if (played && played.catch) {
        played.catch(function () {
          tone(784, 0.14);
        });
      }
    } catch (err) {
      tone(784, 0.14);
    }
  }

  function tone(freq, duration) {
    if (!state.settings.sfx) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.16, audioCtx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration + 0.02);
    } catch (err) {
      /* abaikan */
    }
  }

  /* ---------------------------------------------------------
     5. UI DASAR
     --------------------------------------------------------- */
  var toastTimer = null;

  function toast(message) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2400);
  }

  var SCREEN_IDS = ['login', 'peta', 'latihan', 'hadiah', 'profil', 'sesi', 'pindai', 'pengaturan'];
  var TAB_SCREENS = { peta: 1, latihan: 1, hadiah: 1, profil: 1 };
  var currentScreen = '';

  function show(name) {
    if (SCREEN_IDS.indexOf(name) === -1) return;

    if (name !== 'sesi') closeSheet();
    closeModal();

    SCREEN_IDS.forEach(function (id) {
      var el = document.getElementById('screen-' + id);
      if (el) el.classList.toggle('is-active', id === name);
    });

    currentScreen = name;

    var nav = $('#bottom-nav');
    if (nav) nav.classList.toggle('is-hidden', !TAB_SCREENS[name]);

    $$('#bottom-nav [data-tab]').forEach(function (btn) {
      var active = btn.getAttribute('data-tab') === name;
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    window.scrollTo(0, 0);

    if (name === 'pindai') startScan();
    else stopScan();

    if (name === 'peta') renderPeta();
    if (name === 'latihan') renderLatihan();
    if (name === 'hadiah') renderHadiah();
    if (name === 'profil') renderProfil();
    if (name === 'pengaturan') renderSettings();
  }

  function refreshStars() {
    var shown = state.stars;
    if (currentScreen === 'sesi') {
      var best = state.modulePoints[session.module] || 0;
      shown += Math.max(0, session.earned - best);
    }
    $$('[data-stars]').forEach(function (el) {
      el.textContent = String(shown);
    });
  }

  var ICONS = {
    check: '<path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>',
    lock: '<path fill="currentColor" d="M17 10h-1V7a4 4 0 0 0-8 0v3H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zm-7-3a2 2 0 1 1 4 0v3h-4V7z"/>',
    hotel_class: '<path fill="currentColor" d="M12 2l2.2 6.2L20 10l-5.8 2.2L12 18.5l-2.2-6.3L4 10l5.8-1.8L12 2z"/>',
    star: '<path fill="currentColor" d="M12 2.5l2.8 5.7 6.3.9-4.5 4.4 1.1 6.3L12 16.8l-5.7 3 1.1-6.3-4.5-4.4 6.3-.9L12 2.5z"/>',
    star_outline: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 3.2l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8L12 3.2z"/>',
    graphic_eq: '<path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>',
    abc: '<text x="12" y="16.5" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor" font-family="Nunito,sans-serif">Ab</text>',
    train: '<path fill="currentColor" d="M12 3c-4 0-7 .8-7 4v9a3 3 0 0 0 2.2 2.9L5.5 21h2.2l1.5-2h5.6l1.5 2h2.2l-1.7-2.1A3 3 0 0 0 19 16V7c0-3.2-3-4-7-4zM7 8h10v4H7V8zm1.5 8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm7 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>',
    science: '<path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.5 15h9"/>',
    menu_book: '<path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M2 6a3 3 0 0 1 3-3h7v16H5a3 3 0 0 0-3 3V6zm20 0a3 3 0 0 0-3-3h-7v16h7a3 3 0 0 1 3 3V6z"/>',
    auto_stories: '<path fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="M3 6.5A2.5 2.5 0 0 1 5.5 4H12v16H5.5A2.5 2.5 0 0 0 3 22V6.5zM21 6.5A2.5 2.5 0 0 0 18.5 4H12v16h6.5A2.5 2.5 0 0 1 21 22V6.5z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M6.5 8.5h3M6.5 12h3M14.5 8.5h3M14.5 12h3"/>'
  };

  function iconHtml(name, cls, style) {
    var body = ICONS[name] || '';
    return '<svg class="ico ' + (cls || 'ico-22') + '" viewBox="0 0 24 24" aria-hidden="true"' + (style ? ' style="' + style + '"' : '') + '>' + body + '</svg>';
  }

  function avatarSrc(id) {
    for (var i = 0; i < AVATARS.length; i++) {
      if (AVATARS[i].id === id) return AVATARS[i].src;
    }
    return AVATARS[0].src;
  }

  function renderAvatarMarkup(selectedId, actionName) {
    var html = '';
    AVATARS.forEach(function (avatar) {
      var selected = selectedId === avatar.id;
      html +=
        '<button type="button" class="avatar-choice" role="radio" aria-checked="' + (selected ? 'true' : 'false') + '" aria-label="' + esc(avatar.alt) + '" data-action="' + actionName + '" data-avatar="' + avatar.id + '">' +
        '<span class="avatar-badge" aria-hidden="true">' + iconHtml('check', 'ico-14') + '</span>' +
        '<img src="' + avatar.src + '" alt="" width="58" height="58" />' +
        '</button>';
    });
    return html;
  }

  /* ---------------------------------------------------------
     6. LOGIN / PROFIL BARU
     --------------------------------------------------------- */
  var draft = { name: '', value: 7, other: false, otherValue: '', avatar: 0 };
  var loginMode = 'create';

  function openLogin(mode) {
    loginMode = mode === 'edit' ? 'edit' : 'create';
    var profile = state.profile;

    if (loginMode === 'edit' && profile) {
      var preset = profile.value === 6 || profile.value === 7 || profile.value === 8;
      draft = {
        name: profile.name,
        value: preset ? profile.value : 7,
        other: !preset,
        otherValue: preset ? '' : String(profile.value),
        avatar: profile.avatar
      };
    } else if (!profile) {
      draft = { name: '', value: 7, other: false, otherValue: '', avatar: 0 };
    }

    var title = $('#login-title');
    if (title) title.textContent = loginMode === 'edit' ? 'Ubah profilmu' : 'Selamat datang!';

    var submit = $('#btn-login');
    if (submit) submit.querySelector('span[data-label]').textContent = loginMode === 'edit' ? 'Simpan' : 'Mulai';

    var cancel = $('#btn-login-cancel');
    if (cancel) cancel.classList.toggle('hidden', loginMode !== 'edit');

    var input = $('#name-input');
    if (input) input.value = draft.name;

    renderAgeOptions();
    renderAvatarChoices();
    syncLoginButton();
    show('login');
  }

  function renderAgeOptions() {
    var wrap = $('#age-options');
    if (!wrap) return;

    var html = '';
    [6, 7, 8].forEach(function (value) {
      var selected = !draft.other && draft.value === value;
      html +=
        '<button type="button" class="age-card" role="radio" aria-checked="' + (selected ? 'true' : 'false') + '" data-action="login-value" data-value="' + value + '">' +
        '<span>' + value + '</span>' +
        '</button>';
    });
    html +=
      '<button type="button" class="age-card age-card--other" role="radio" aria-checked="' + (draft.other ? 'true' : 'false') + '" data-action="login-value" data-value="other">' +
      'Lainnya' +
      '</button>';

    wrap.innerHTML = html;
    wrap.className = 'age-grid';
    wrap.setAttribute('aria-label', 'Pilih usia');

    var customWrap = $('#age-custom-wrap');
    if (customWrap) customWrap.classList.toggle('hidden', !draft.other);

    var input = $('#age-custom-input');
    if (input) input.value = draft.other ? draft.otherValue : '';
  }

  function renderAvatarChoices() {
    var wrap = $('#avatar-grid');
    if (!wrap) return;
    wrap.innerHTML = renderAvatarMarkup(draft.avatar, 'login-avatar');
  }

  function syncLoginButton() {
    var btn = $('#btn-login');
    if (!btn) return;
    var customOk = !draft.other ||
      (/^[0-9]{1,3}$/.test(draft.otherValue) && Number(draft.otherValue) >= 1 && Number(draft.otherValue) <= 99);
    var ok = draft.name.trim().length >= 2 && draft.avatar > 0 && customOk;
    btn.disabled = !ok;
  }

  function submitLogin() {
    var name = draft.name.trim();
    if (name.length < 2) {
      toast('Tulis namamu dulu ya.');
      var input = $('#name-input');
      if (input) input.focus();
      return;
    }
    if (!draft.avatar) {
      toast('Pilih satu avatar dulu ya.');
      return;
    }

    var age;
    if (draft.other) {
      age = parseInt(draft.otherValue, 10);
      if (!isFinite(age) || age < 1 || age > 99) {
        toast('Tulis usiamu dulu ya, antara 1 sampai 99.');
        var ageInput = $('#age-custom-input');
        if (ageInput) ageInput.focus();
        return;
      }
    } else {
      age = clampInt(draft.value, 6, 8, 7);
    }

    state.profile = {
      name: name.slice(0, 20),
      mode: 'usia',
      value: age,
      avatar: clampInt(draft.avatar, 1, AVATARS.length, 1)
    };
    if (!state.createdAt) state.createdAt = new Date().toISOString();
    saveState();

    var wasEdit = loginMode === 'edit';
    renderProfileChrome();
    show(wasEdit ? 'profil' : 'peta');
    if (!wasEdit) playMapReveal();
    toast(wasEdit ? 'Profil diperbarui.' : 'Selamat belajar!');
    if (!wasEdit) speak('Halo! Ayo mulai belajar membaca.');
  }

  function renderProfileChrome() {
    var p = state.profile;
    var src = avatarSrc(p ? p.avatar : 1);
    $$('[data-avatar-img]').forEach(function (img) {
      img.src = src;
    });
    refreshStars();
  }

  /* ---------------------------------------------------------
     7. PETA BELAJAR
     --------------------------------------------------------- */
  var MAP_NODES = [
    { left: 73.5, top: 86.4 },
    { left: 26.5, top: 71.2 },
    { left: 50.0, top: 54.5 },
    { left: 76.5, top: 37.8 },
    { left: 25.0, top: 22.7 },
    { left: 50.0, top: 8.5 }
  ];

  var TRAIL = [
    'M 250 570',
    'C 190 555, 120 535, 90 470',
    'C 60 405, 120 380, 170 360',
    'C 220 340, 290 310, 260 250',
    'C 230 190, 125 200, 85 150',
    'C 55 105, 130 75, 170 55'
  ];

  var LEVEL_LOGOS = [
    'img/level/level-1.webp',
    'img/level/level-2.webp',
    'img/level/level-3.webp',
    'img/level/level-4.webp',
    'img/level/level-5.webp',
    'img/level/level-6.webp'
  ];

  var walkTimer = null;
  var mapVeilTimer = null;
  var mapRevealLocked = false;

  function walkerPos(nodeIndex) {
    var pt = MAP_NODES[Math.max(0, Math.min(nodeIndex, MAP_NODES.length - 1))];
    return {
      left: Math.max(14, pt.left - 15) + '%',
      top: Math.max(9, pt.top - 18) + '%'
    };
  }

  function starsFor(rating, size) {
    var s = size || 22;
    var html = '';
    for (var i = 1; i <= 3; i++) {
      html += iconHtml(i <= rating ? 'star' : 'star_outline', '', 'width:' + s + 'px;height:' + s + 'px;color:' + (i <= rating ? '#FFC53D' : '#D9CFC0'));
    }
    return html;
  }

  function moduleRating(mod, points) {
    var max = mod.questions.length * 2;
    if (!max) return 0;
    return Math.max(1, Math.min(3, Math.round((points / max) * 3)));
  }

  function reducedMotion() {
    if (document.body.classList.contains('reduce-motion')) return true;
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (err) {
      return false;
    }
  }

  function trailStartPoint(index) {
    if (index <= 0) return '';
    var parts = TRAIL[index - 1].trim().split(/[\s,]+/);
    var nums = parts.slice(1).map(Number);
    return 'M ' + nums[nums.length - 2] + ' ' + nums[nums.length - 1] + ' ';
  }

  function renderTrail(active) {
    var trail = $('#trail');
    if (!trail) return;
    var donePath = TRAIL.slice(0, active).join(' ');
    var todoPath = trailStartPoint(active) + TRAIL.slice(active).join(' ');
    trail.innerHTML =
      '<path id="trail-base" d="' + TRAIL.join(' ') + '" fill="none" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" filter="url(#trailShadow)"></path>' +
      '<path id="trail-done" d="' + donePath + '" fill="none" stroke="#F59E0B" stroke-width="8" stroke-linecap="round"></path>' +
      '<path class="trail-future" d="' + todoPath + '" fill="none" stroke="#CBD5E1" stroke-width="6" stroke-dasharray="6 12" stroke-linecap="round"></path>';
  }

  function renderStones(active) {
    var stones = $('#stones');
    var base = $('#trail-base');
    var done = $('#trail-done');
    if (!stones) return;
    if (!base || typeof base.getTotalLength !== 'function') {
      stones.innerHTML = '';
      return;
    }
    var total = 0;
    var doneUntil = 0;
    try {
      total = base.getTotalLength();
      doneUntil = done && typeof done.getTotalLength === 'function'
        ? done.getTotalLength()
        : total * ((active - 1) / Math.max(1, MODULES.length - 1));
    } catch (err) {
      total = 0;
    }
    if (!total) {
      stones.innerHTML = '';
      return;
    }
    var html = '';
    for (var d = 16; d < total - 6; d += 24) {
      var pt = base.getPointAtLength(d);
      html +=
        '<span class="stone' + (d <= doneUntil + 2 ? ' is-done' : '') + '" style="left:' + (pt.x / 340 * 100) + '%;top:' + (pt.y / 660 * 100) + '%"></span>';
    }
    stones.innerHTML = html;
  }

  /* ---------------------------------------------------------
     Awan penutup peta (muncul setiap selesai login)
     --------------------------------------------------------- */
  function setMapInert(locked) {
    ["#path", "#stones"].forEach(function (sel) {
      var el = $(sel);
      if (!el) return;
      if (locked) el.setAttribute("inert", "");
      else el.removeAttribute("inert");
    });
  }

  function revealMapVeil() {
    var veil = $("#map-veil");
    if (!veil) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    veil.classList.add("is-open");
    veil.style.pointerEvents = "none";
    mapVeilTimer = window.setTimeout(function () {
      veil.hidden = true;
      mapRevealLocked = false;
      document.body.classList.remove("map-busy");
      setMapInert(false);
      var card = document.querySelector(".map-card");
      if (card) card.removeAttribute("aria-busy");
    }, reduce ? 260 : 1500);
  }

  function playMapReveal() {
    var veil = $("#map-veil");
    if (!veil) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    clearTimeout(mapVeilTimer);
    mapRevealLocked = true;
    document.body.classList.add("map-busy");
    setMapInert(true);
    var card = document.querySelector(".map-card");
    if (card) card.setAttribute("aria-busy", "true");
    veil.hidden = false;
    veil.style.transition = "none";
    veil.style.pointerEvents = "auto";
    veil.classList.remove("is-open");
    void veil.offsetWidth; /* paksa opacity kembali 1 tanpa animasi */
    veil.style.transition = "";
    mapVeilTimer = window.setTimeout(revealMapVeil, reduce ? 220 : 1000);
  }

  function renderPeta() {
    var path = $('#path');
    if (!path) return;

    var complete = state.completed;
    var allDone = complete >= MODULES.length;
    var active = Math.min(complete + 1, MODULES.length);
    var mod = MODULES[active - 1];
    var profile = state.profile;

    var greet = $('#peta-greeting');
    if (greet) greet.textContent = profile ? 'Halo, ' + profile.name + '!' : 'Halo, selamat datang!';

    renderTrail(active);
    renderStones(active);

    var nodes = '';
    MODULES.forEach(function (m, i) {
      var num = i + 1;
      var isDone = num <= complete;
      var isActive = num === complete + 1;
      var isLocked = num > complete + 1;
      var rating = isDone ? moduleRating(m, state.modulePoints[num] || 0) : 0;
      var cls = isDone ? 'is-done' : isActive ? 'is-active' : 'is-locked';
      var badge = isDone
        ? '<span class="node-badge is-check">' + iconHtml('check', 'ico-12') + '</span>'
        : isLocked
          ? '<span class="node-badge is-lock">' + iconHtml('lock', 'ico-12') + '</span>'
          : '<span class="node-badge is-star">' + iconHtml('hotel_class', 'ico-12') + '</span>';

      nodes +=
        '<div class="map-node ' + cls + '" style="left:' + MAP_NODES[i].left + '%;top:' + MAP_NODES[i].top + '%" data-action="open-module" data-module="' + num + '"' + (isLocked ? ' data-locked="1"' : '') + ' role="button" tabindex="0" aria-label="Level ' + num + ': ' + esc(m.title) + '">' +
        '<span class="node-stack">' +
        (isActive ? '<span class="pulse-ring" aria-hidden="true"></span>' : '') +
        '<span class="node-bubble"><img class="level-logo" src="' + LEVEL_LOGOS[i] + '" alt="" width="54" height="54" />' + badge + '</span>' +
        '</span>' +
        '<span class="node-label' + (isActive ? ' is-blue' : '') + '">' +
        (isActive ? '<span class="ping-dot" aria-hidden="true"></span>' : '') +
        '<span class="node-title">' + num + '. ' + esc(m.title) + '</span>' +
        (!isActive && !isLocked ? '<span class="node-stars" aria-hidden="true">' + starsFor(rating, 10) + '</span>' : '') +
        '</span>' +
        '</div>';
    });
    path.innerHTML = nodes;

    var walker = $('#walker');
    if (walker) {
      var pos = walkerPos(active - 1);
      walker.style.left = pos.left;
      walker.style.top = pos.top;
    }
    var bubble = $('#walker-bubble');
    if (bubble) bubble.textContent = allDone ? 'Hebat!' : 'Ayo!';

    var walkImg = $('#walker-img');
    if (walkImg) walkImg.src = avatarSrc(profile ? profile.avatar : 1);

    var quest = $('#peta-current');
    if (quest && mod) {
      quest.innerHTML =
        '<div class="start-card">' +
        '<span class="start-logo"><img class="level-logo" src="' + LEVEL_LOGOS[active - 1] + '" alt="" width="44" height="44" /></span>' +
        '<div class="min-w-0 flex-1">' +
        '<p class="start-kicker">' + (allDone ? 'Semua modul selesai' : 'Modul ' + active) + '</p>' +
        '<p class="start-title">' + esc(mod.title) + '</p>' +
        '</div>' +
        '<button type="button" class="btn-primary btn-sm" data-action="open-module" data-module="' + active + '"' + (mapLocked ? ' disabled' : '') + '>' + (mapLocked ? 'Tunggu...' : allDone ? 'Ulangi' : 'Mulai') + '</button>' +
        '</div>';
    }
  }

  function startUnlockWalk(fromNode) {
    var active = Math.min(state.completed + 1, MODULES.length);
    var unlocked = MODULES[active - 1].title;
    var walker = $('#walker');
    if (!walker) return;

    window.clearTimeout(walkTimer);
    mapLocked = true;

    if (reducedMotion() || fromNode >= MODULES.length) {
      mapLocked = false;
      renderPeta();
      if (fromNode >= MODULES.length) {
        sparkle(walker);
        toast('Semua modul selesai!');
      } else {
        toast('Hore! ' + unlocked + ' terbuka!');
        playVoice('buka-level', 'Selamat! ' + unlocked + ' terbuka.');
      }
      return;
    }

    var fromPos = walkerPos(fromNode - 1);
    var toPos = walkerPos(active - 1);
    renderPeta();

    try {
      walker.animate([fromPos, toPos], { duration: 1800, easing: 'ease-in-out' });
    } catch (err) {
      /* animasi opsional */
    }

    walkTimer = window.setTimeout(function () {
      walkTimer = null;
      mapLocked = false;
      if (currentScreen === 'peta') {
        renderPeta();
        sparkle(walker);
      }
      toast('Hore! ' + unlocked + ' terbuka!');
      playVoice('buka-level', 'Selamat! ' + unlocked + ' terbuka.');
    }, 1850);
  }

  function sparkle(anchor) {
    var layer = $('#sparkles');
    if (!layer || !anchor) return;
    var rect = anchor.getBoundingClientRect();
    var mapRect = layer.getBoundingClientRect();
    for (var i = 0; i < 10; i++) {
      var s = document.createElement('span');
      s.className = 'sparkle';
      s.innerHTML = '<img src="img/kit/star.png" alt="" width="14" height="14" />';
      s.style.left = (rect.left - mapRect.left + rect.width / 2 + (Math.random() * 90 - 45)) + 'px';
      s.style.top = (rect.top - mapRect.top + rect.height / 2 + (Math.random() * 40 - 20)) + 'px';
      s.style.animationDelay = (Math.random() * 0.25) + 's';
      layer.appendChild(s);
      window.setTimeout(function (el) {
        return function () {
          if (el.parentNode) el.parentNode.removeChild(el);
        };
      }(s), 1600);
    }
  }

  /* ---------------------------------------------------------
     8. TAB LATIHAN
     --------------------------------------------------------- */
  function renderLatihan() {
    var cont = $('#lat-continue');
    if (cont) {
      var next = Math.min(state.completed + 1, MODULES.length);
      var allDone = state.completed >= MODULES.length;
      var mod = MODULES[next - 1];
      cont.innerHTML =
        '<div class="start-card">' +
        '<span class="row-icon"><img class="level-logo" src="' + LEVEL_LOGOS[next - 1] + '" alt="" width="30" height="30" /></span>' +
        '<div class="min-w-0 flex-1">' +
        '<p class="start-kicker">' + (allDone ? 'Semua modul selesai' : 'Modul ' + next) + '</p>' +
        '<p class="start-title">' + esc(mod.title) + '</p>' +
        '</div>' +
        '<button type="button" class="btn-primary btn-sm" data-action="open-module" data-module="' + next + '">' + (allDone ? 'Ulangi' : 'Mulai') + '</button>' +
        '</div>';
    }

    var quick = $('#lat-quick');
    if (quick) {
      var tiles = '';
      for (var i = 0; i < 3; i++) {
        var m = MODULES[i];
        tiles +=
          '<button type="button" class="card-soft quick-tile" data-action="open-module" data-module="' + m.n + '">' +
          '<span class="quick-tile-icon"><img class="level-logo" src="' + LEVEL_LOGOS[i] + '" alt="" width="34" height="34" /></span>' +
          '<span class="quick-tile-label">' + esc(m.title) + '</span>' +
          '</button>';
      }
      quick.innerHTML = tiles;
    }

    var skills = $('#lat-skills');
    if (skills) {
      var rows = '';
      MODULES.forEach(function (m, i) {
        var num = i + 1;
        var locked = num > state.completed + 1;
        var rating = num <= state.completed ? moduleRating(m, state.modulePoints[num] || 0) : 0;
        rows +=
          '<button type="button" class="row-item" data-action="open-module" data-module="' + num + '"' + (locked ? ' data-locked="1"' : '') + '>' +
          '<span class="row-icon">' + (locked ? iconHtml('lock', 'ico-20') : '<img class="level-logo" src="' + LEVEL_LOGOS[i] + '" alt="" width="30" height="30" />') + '</span>' +
          '<span class="row-label">' + esc(m.title) + '</span>' +
          '<span class="row-stars">' + (locked ? '' : starsFor(rating, 14)) + '</span>' +
          '</button>';
      });
      skills.innerHTML = rows;
    }
  }

  /* ---------------------------------------------------------
     9. TAB HADIAH
     --------------------------------------------------------- */
  function renderHadiah() {
    var total = $('#hadiah-total');
    if (total) total.textContent = String(state.stars);
    var totalBig = $('#hadiah-total-big');
    if (totalBig) totalBig.textContent = String(state.stars);

    var unlocked = 0;
    BADGES.forEach(function (b) {
      if (state.completed >= b.need) unlocked += 1;
    });

    var badgesCount = $('#hadiah-badges');
    if (badgesCount) badgesCount.textContent = String(unlocked);
    var levelEl = $('#hadiah-level');
    if (levelEl) levelEl.textContent = String(Math.min(state.completed + 1, MODULES.length));

    var badges = $('#badges');
    if (badges) {
      var html = '';
      BADGES.forEach(function (b) {
        var on = state.completed >= b.need;
        html +=
          '<div class="badge-tile' + (on ? '' : ' is-locked') + '">' +
          '<span class="badge-icon">' + iconHtml(on ? b.icon : 'lock', 'ico-22') + '</span>' +
          '<span class="min-w-0"><span class="badge-title">' + esc(b.title) + '</span>' +
          '<span class="badge-sub">' + (on ? 'Terbuka' : 'Modul ' + b.need) + '</span></span>' +
          '</div>';
      });
      badges.innerHTML = html;
    }

    var week = $('#week');
    if (week) {
      var names = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
      var cells = '';
      for (var i = 6; i >= 0; i--) {
        var d = new Date();
        d.setDate(d.getDate() - i);
        var key = dayKey(d);
        var count = state.days[key] || 0;
        var today = i === 0;
        cells +=
          '<div class="day-col">' +
          '<span class="day ' + (count > 0 ? 'day-on' : 'day-off') + (today ? ' day-today' : '') + '">' +
          iconHtml(count > 0 ? 'star' : 'star_outline', 'ico-16') + '</span>' +
          '<span class="day-label' + (today ? ' day-label--today' : '') + '">' + names[d.getDay()] + '</span>' +
          '</div>';
      }
      week.innerHTML = cells;
    }
  }

  /* ---------------------------------------------------------
     10. TAB PROFIL
     --------------------------------------------------------- */
  function renderProfil() {
    var p = state.profile;
    if (!p) {
      openLogin('create');
      return;
    }
    var nameEl = $('#profil-name');
    if (nameEl) nameEl.textContent = p.name;

    var meta = $('#profil-meta');
    if (meta) meta.textContent = 'Usia ' + p.value + ' tahun';

    var level = Math.min(state.completed + 1, MODULES.length);
    var levelEl = $('#profil-level');
    if (levelEl) levelEl.textContent = 'Level ' + level;

    var starsEl = $('#profil-stars');
    if (starsEl) starsEl.textContent = String(state.stars);

    var badgesEl = $('#profil-badges');
    if (badgesEl) {
      var count = 0;
      BADGES.forEach(function (b) {
        if (state.completed >= b.need) count++;
      });
      badgesEl.textContent = String(count);
    }

    var img = $('#profil-avatar');
    if (img) img.src = avatarSrc(p.avatar);
  }

  /* ---------------------------------------------------------
     11. SESI LATIHAN
     --------------------------------------------------------- */
  var session = {
    module: 1,
    index: 0,
    selected: null,
    arranged: [],
    groups: {},
    activeItem: null,
    tried: false,
    earned: 0
  };
  var sheetOpen = false;
  var mapLocked = false;

  function currentQuestion() {
    var mod = MODULES[session.module - 1];
    return mod ? mod.questions[session.index] : null;
  }

  function resetQuestionAnswerState(q) {
    session.selected = null;
    session.arranged = [];
    session.groups = {};
    session.activeItem = q && q.type === 'group' && q.items.length ? q.items[0].id : null;
  }

  function openModule(moduleNumber) {
    if (!state.profile) {
      openLogin('create');
      return;
    }
    if (mapLocked) {
      toast('Tunggu sebentar, masih berjalan menuju modul.');
      return;
    }
    var n = clampInt(moduleNumber, 1, MODULES.length, 1);
    if (n > state.completed + 1) {
      toast('Selesaikan modul sebelumnya dulu ya!');
      return;
    }
    session = { module: n, index: 0, selected: null, arranged: [], groups: {}, activeItem: null, tried: false, earned: 0 };
    resetQuestionAnswerState(currentQuestion());
    show('sesi');
    renderQuestion();
    if (VOICE.enabled) playVoice('intro-' + n, '');
  }

  function optionGridClass(options) {
    var maxLen = 0;
    var hasArt = false;
    for (var i = 0; i < options.length; i++) {
      var opt = options[i];
      var label = typeof opt === 'string' ? opt : opt.label;
      if (opt && opt.art) hasArt = true;
      var len = String(label).length;
      if (len > maxLen) maxLen = len;
    }
    if (hasArt && options.length === 3) return 'options-grid options-grid--3';
    if (options.length === 2 && maxLen <= 12) return 'options-grid';
    if (options.length === 3 && maxLen <= 4) return 'options-grid options-grid--3';
    return 'options-grid options-grid--stack';
  }

  function renderQuestionVisual(q) {
    var visual = $('#q-visual');
    if (!visual) return;
    var html = '';

    if (q.art && ARTS[q.art]) {
      html += '<div class="art-box">' + ARTS[q.art] + '</div>';
    }
    if (q.promptBadge) {
      html += '<div class="prompt-badge">' + esc(q.promptBadge) + '</div>';
    }
    if (q.type === 'read' && q.readText) {
      var words = q.readText.split(/\s+/);
      var wordHtml = '';
      words.forEach(function (word, idx) {
        wordHtml += '<button type="button" class="read-word" data-action="speak-word" data-word-idx="' + idx + '">' + esc(word) + '</button>';
      });
      html += '<div class="read-box">' + wordHtml + '</div>';
      html += '<p class="read-hint">Ketuk kata untuk mendengar, lalu baca perlahan</p>';
    }

    if (html) {
      visual.innerHTML = html;
      visual.classList.remove('hidden');
    } else {
      visual.innerHTML = '';
      visual.classList.add('hidden');
    }
  }

  function renderArrangeBody(q, wrap) {
    wrap.className = 'arrange-wrap';
    var slotsHtml = '';
    for (var i = 0; i < q.tiles.length; i++) {
      var placedIdx = session.arranged[i];
      if (placedIdx != null) {
        slotsHtml +=
          '<button type="button" class="arrange-slot" data-action="arrange-remove" data-slot="' + i + '" aria-label="Hapus ' + esc(q.tiles[placedIdx]) + '">' +
          esc(q.tiles[placedIdx]) +
          '</button>';
      } else {
        slotsHtml += '<span class="arrange-slot arrange-slot--empty" aria-hidden="true">' + (i + 1) + '</span>';
      }
    }

    var poolHtml = '';
    q.tiles.forEach(function (tile, idx) {
      var used = session.arranged.indexOf(idx) !== -1;
      poolHtml +=
        '<button type="button" class="tile-btn" data-action="arrange-pick" data-tile="' + idx + '"' + (used ? ' disabled' : '') + '>' +
        esc(tile) +
        '</button>';
    });

    wrap.innerHTML =
      '<div class="arrange-tray" aria-label="Susunan jawaban">' + slotsHtml + '</div>' +
      '<div class="arrange-pool" aria-label="Pilihan kepingan">' + poolHtml + '</div>';
  }

  function renderGroupBody(q, wrap) {
    wrap.className = 'group-wrap';
    var unplaced = q.items.filter(function (item) {
      return !session.groups[item.id];
    });
    if (unplaced.length && (!session.activeItem || session.groups[session.activeItem])) {
      session.activeItem = unplaced[0].id;
    } else if (!unplaced.length) {
      session.activeItem = null;
    }

    var poolHtml = '';
    if (unplaced.length) {
      unplaced.forEach(function (item) {
        var active = session.activeItem === item.id;
        poolHtml +=
          '<button type="button" class="group-chip' + (active ? ' is-selected' : '') + '" data-action="group-select" data-item="' + esc(item.id) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
          esc(item.label) +
          '</button>';
      });
    } else {
      poolHtml = '<p class="read-hint">Semua kata sudah masuk kelompok. Ketuk Periksa!</p>';
    }

    var bucketsHtml = '';
    q.buckets.forEach(function (bucket) {
      var inside = q.items.filter(function (item) {
        return session.groups[item.id] === bucket.id;
      });
      var chipsHtml = '';
      if (inside.length) {
        inside.forEach(function (item) {
          chipsHtml +=
            '<span class="bucket-chip" role="button" tabindex="0" data-action="group-remove" data-item="' + esc(item.id) + '" aria-label="Keluarkan ' + esc(item.label) + '">' +
            esc(item.label) + ' Ã—' +
            '</span>';
        });
      } else {
        chipsHtml = '<span class="bucket-empty">Ketuk untuk taruh di sini</span>';
      }

      bucketsHtml +=
        '<button type="button" class="bucket-card" data-action="group-drop" data-bucket="' + esc(bucket.id) + '">' +
        '<span class="bucket-label">' + esc(bucket.label) + '</span>' +
        '<span class="bucket-chips">' + chipsHtml + '</span>' +
        '</button>';
    });

    wrap.innerHTML =
      '<div class="group-pool" aria-label="Kata yang akan dikelompokkan">' + poolHtml + '</div>' +
      '<div class="group-buckets" aria-label="Kelompok bunyi">' + bucketsHtml + '</div>';
  }

  function renderChoiceBody(q, wrap) {
    wrap.className = optionGridClass(q.options);
    var html = '';
    q.options.forEach(function (opt, index) {
      var label = typeof opt === 'string' ? opt : opt.label;
      var art = opt && opt.art ? ARTS[opt.art] : '';
      var hideLabel = !!(art && opt && opt.hideLabel);
      var len = String(label).length;
      var sizeClass = len > 18 ? ' is-very-long' : len > 9 ? ' is-long' : '';
      var selected = session.selected === label;
      html +=
        '<button type="button" class="option' + (art ? ' option--art' : '') + '" data-action="select" data-index="' + index + '" aria-pressed="' + (selected ? 'true' : 'false') + '"' +
        (hideLabel ? ' aria-label="' + esc(label) + '"' : '') + '>' +
        (art ? '<span class="option-art">' + art + '</span>' : '') +
        (hideLabel ? '' : '<span class="t-option' + sizeClass + '">' + esc(label) + '</span>') +
        '</button>';
    });
    wrap.innerHTML = html;
  }

  /* ---------------------------------------------------------
     Pengenalan suara untuk soal membaca (Modul 5)
     --------------------------------------------------------- */
  var speechRec = null;
  var speechListening = false;
  var speechTimer = null;
  var speechGotResult = false;
  var SPEECH_TIMEOUT_MS = 15000;
  var IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function isIOSStandalone() {
    if (!IS_IOS) return false;
    try {
      return window.navigator.standalone === true ||
        (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
    } catch (err) {
      return false;
    }
  }

  function isIOSNonSafari() {
    if (!IS_IOS) return false;
    return /CriOS|FxiOS|EdgiOS|OPiOS|GSA/.test(navigator.userAgent);
  }

  function speechMode() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return 'unsupported';
    /* iOS memblokir mikrofon di http:// (termasuk IP lokal) dan file:// */
    if (location.protocol === 'file:' || window.isSecureContext === false) return 'insecure';
    return 'ok';
  }

  function clearSpeechTimer() {
    if (speechTimer) {
      clearTimeout(speechTimer);
      speechTimer = null;
    }
  }

  function startSpeechTimer(rec) {
    clearSpeechTimer();
    speechTimer = setTimeout(function () {
      try { rec.stop(); } catch (err) { /* abaikan */ }
    }, SPEECH_TIMEOUT_MS);
  }

  function normalizeSpeech(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function levenshtein(a, b) {
    var m = a.length;
    var n = b.length;
    if (!m) return n;
    if (!n) return m;
    var prev = [];
    var cur = [];
    var j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (var i = 1; i <= m; i++) {
      cur[0] = i;
      for (var k = 1; k <= n; k++) {
        var cost = a.charAt(i - 1) === b.charAt(k - 1) ? 0 : 1;
        cur[k] = Math.min(prev[k] + 1, cur[k - 1] + 1, prev[k - 1] + cost);
      }
      prev = cur.slice();
    }
    return prev[n];
  }

  function readAnswerMatches(target, said) {
    var t = normalizeSpeech(target);
    var s = normalizeSpeech(said);
    if (!t || !s) return false;
    if (t === s) return true;

    var ratio = 1 - levenshtein(t, s) / Math.max(t.length, s.length);

    /* satu kata: toleransi salah dengar tipis (mis. "sepedah") */
    if (t.indexOf(' ') === -1) return ratio >= 0.8;

    /* kalimat: minimal 75% kata target muncul, atau mirip >= 80% */
    var targetWords = t.split(' ');
    var saidWords = s.split(' ');
    var hit = 0;
    targetWords.forEach(function (word) {
      if (saidWords.indexOf(word) !== -1) hit++;
    });
    return hit / targetWords.length >= 0.75 || ratio >= 0.8;
  }

  function setVoiceStatus(text, kind) {
    var el = $('#voice-status');
    if (!el) return;
    el.textContent = text;
    el.classList.remove('is-ok', 'is-bad');
    if (kind === 'ok') el.classList.add('is-ok');
    if (kind === 'bad') el.classList.add('is-bad');
  }

  function setVoiceButton(listening, supported) {
    var btn = $('#voice-btn');
    if (!btn) return;
    btn.classList.toggle('is-listening', !!listening);
    btn.setAttribute('aria-pressed', listening ? 'true' : 'false');
    var label = btn.querySelector('[data-voice-label]');
    if (label) label.textContent = listening ? 'Mendengarkan...' : 'Mulai Bicara';
    if (!supported) btn.disabled = true;
  }

  function stopVoiceRead() {
    if (speechTimer) {
      clearTimeout(speechTimer);
      speechTimer = null;
    }
    if (speechRec) {
      try {
        speechRec.onresult = null;
        speechRec.onerror = null;
        speechRec.onend = null;
        speechRec.stop();
      } catch (err) { /* abaikan */ }
      speechRec = null;
    }
    speechListening = false;
    setVoiceButton(false, true);
  }

  function renderReadVoice(q, wrap) {
    var mode = speechMode();
    var supported = mode === 'ok';
    var message;
    if (mode === 'insecure') {
      message = 'Mikrofon hanya bisa dipakai lewat alamat https:// (di iPhone, http:// atau IP lokal juga diblokir). Pakai "Sudah saya baca" dulu.';
    } else if (mode === 'unsupported') {
      message = 'Perangkat atau browser ini belum mendukung pengenalan suara. Pakai "Sudah saya baca".';
    } else if (isIOSStandalone()) {
      message = 'Tekan tombol, lalu baca dengan jelas. Di iPhone, jika mikrofon tidak merespons, buka lewat aplikasi Safari (bukan ikon Home Screen).';
    } else if (isIOSNonSafari()) {
      message = 'Tekan tombol, lalu baca dengan jelas. Di iPhone, pengenalan suara paling stabil lewat Safari.';
    } else {
      message = 'Tekan tombol, lalu baca dengan suara jelas.';
    }
    wrap.className = 'read-voice';
    wrap.innerHTML =
      '<button type="button" id="voice-btn" class="voice-btn" data-action="voice-read" aria-pressed="false"' +
      (supported ? '' : ' disabled') + '>' +
      '<svg class="ico ico-22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 10.5a7 7 0 0 0 14 0M12 17.5V21M8.5 21h7"/></svg>' +
      '<span data-voice-label>Mulai Bicara</span></button>' +
      '<p id="voice-status" class="voice-status" role="status" aria-live="polite">' + message + '</p>';
  }

  function startVoiceRead() {
    var q = currentQuestion();
    if (!q || q.type !== 'read') return;

    var mode = speechMode();
    if (mode === 'insecure') {
      setVoiceStatus('Mikrofon butuh alamat https://. Di iPhone, http:// atau IP lokal akan diblokir.', 'bad');
      toast('Buka aplikasi lewat alamat https:// agar mikrofon bisa dipakai.');
      return;
    }
    if (mode === 'unsupported') {
      setVoiceStatus('Perangkat atau browser ini belum mendukung pengenalan suara. Pakai "Sudah saya baca".', 'bad');
      toast('Pengenalan suara belum didukung perangkat ini.');
      return;
    }

    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      toast('Pengenalan suara belum didukung perangkat ini.');
      return;
    }
    if (speechListening) {
      stopVoiceRead();
      setVoiceStatus('Berhenti mendengarkan. Coba lagi ya.', '');
      return;
    }

    stopVoice();
    stopVoiceRead();
    speechGotResult = false;

    var rec = new SR();
    speechRec = rec;
    rec.lang = 'id-ID';
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 5;

    var target = q.readText || q.answer || '';

    rec.onstart = function () {
      speechListening = true;
      setVoiceButton(true, true);
      setVoiceStatus('Mendengarkan... baca dengan jelas.', '');
      /* Timer baru mulai setelah mikrofon benar-benar aktif,
         supaya dialog izin di iPhone tidak memakan waktu membaca. */
      startSpeechTimer(rec);
    };

    rec.onresult = function (event) {
      speechGotResult = true;
      clearSpeechTimer();
      var result = event.results && event.results[0];
      if (!result) return;

      var best = '';
      var pass = false;
      for (var i = 0; i < result.length; i++) {
        var said = result[i] && result[i].transcript ? result[i].transcript : '';
        if (!best) best = said;
        if (readAnswerMatches(target, said)) {
          pass = true;
          best = said;
          break;
        }
      }

      setVoiceStatus('Aku dengar: "' + best + '"', pass ? 'ok' : 'bad');

      if (pass) {
        checkAnswer(); /* tipe read -> benar, langsung kartu Hebat */
      } else {
        session.tried = true;
        showSheet('retry', q);
        var bodyEl = $('#sheet-body');
        if (bodyEl) {
          var heard = best
            ? 'Aku dengar "' + best + '". '
            : 'Aku belum menangkap suaramu. ';
          bodyEl.textContent = heard + 'Coba baca: ' + target;
        }
      }
    };

    rec.onerror = function (event) {
      speechGotResult = true;
      speechListening = false;
      clearSpeechTimer();
      setVoiceButton(false, true);
      var code = event && event.error ? event.error : '';
      if (code === 'not-allowed') {
        setVoiceStatus(IS_IOS
          ? 'Izin mikrofon ditolak. Di iPhone: Settings > Safari > Mikrofon, dan aktifkan Dikte di Settings > General > Keyboard.'
          : 'Izin mikrofon ditolak. Izinkan akses mikrofon lalu coba lagi.', 'bad');
      } else if (code === 'service-not-allowed') {
        setVoiceStatus(IS_IOS
          ? 'Layanan suara diblokir. Aktifkan Dikte (Settings > General > Keyboard) dan Siri, lalu coba lagi.'
          : 'Layanan pengenalan suara diblokir. Periksa izin mikrofon lalu coba lagi.', 'bad');
      } else if (code === 'no-speech') {
        setVoiceStatus('Belum ada suara. Coba baca lebih dekat ke mikrofon.', 'bad');
      } else if (code === 'network') {
        setVoiceStatus('Pengenalan suara butuh koneksi internet.', 'bad');
      } else if (code === 'audio-capture') {
        setVoiceStatus('Mikrofon tidak ditemukan.', 'bad');
      } else if (code === 'language-not-supported') {
        setVoiceStatus('Bahasa Indonesia belum didukung pengenalan suara di perangkat ini. Pakai "Sudah saya baca".', 'bad');
      } else if (code !== 'aborted') {
        setVoiceStatus('Gagal mendengarkan. Coba lagi ya.', 'bad');
      }
    };

    rec.onend = function () {
      speechListening = false;
      speechRec = null;
      clearSpeechTimer();
      setVoiceButton(false, true);
      if (!speechGotResult) {
        setVoiceStatus('Belum terdengar. Tekan lagi dan baca dengan jelas.', '');
      }
    };

    /* Tampilkan status menunggu izin; timer belum berjalan. */
    speechListening = true;
    setVoiceButton(true, true);
    setVoiceStatus(IS_IOS ? 'Menunggu izin mikrofon...' : 'Menyiapkan mikrofon...', '');

    try {
      rec.start();
    } catch (err) {
      setVoiceStatus('Mikrofon tidak bisa dimulai. Coba lagi.', 'bad');
      speechListening = false;
      speechRec = null;
      clearSpeechTimer();
      setVoiceButton(false, true);
      return;
    }
  }

  function renderOptionsArea(q) {
    var options = $('#options');
    if (!options) return;

    if (q.type === 'read') {
      renderReadVoice(q, options);
      return;
    }

    if (q.type === 'arrange') {
      renderArrangeBody(q, options);
      return;
    }

    if (q.type === 'group') {
      renderGroupBody(q, options);
      return;
    }

    renderChoiceBody(q, options);
  }

  function syncCheckButton(q) {
    var check = $('#btn-check');
    if (!check || !q) return;

    if (q.type === 'read') {
      check.disabled = false;
      check.textContent = 'Sudah saya baca';
      return;
    }

    check.textContent = 'Periksa';
    if (q.type === 'arrange') {
      check.disabled = session.arranged.length !== q.tiles.length;
      return;
    }
    if (q.type === 'group') {
      var allPlaced = q.items.every(function (item) {
        return !!session.groups[item.id];
      });
      check.disabled = !allPlaced;
      return;
    }

    check.disabled = session.selected == null;
  }

  function renderQuestion() {
    stopVoiceRead();
    var mod = MODULES[session.module - 1];
    var q = currentQuestion();
    if (!mod || !q) return;

    var totalQ = mod.questions.length;
    var step = session.index + 1;

    var title = $('#sesi-title');
    if (title) title.textContent = 'Modul ' + session.module + ' Â· ' + mod.title;

    var label = $('#sesi-progress-text');
    if (label) label.textContent = 'Soal ' + step + ' dari ' + totalQ;

    var track = $('#sesi-progress-track');
    if (track) {
      track.setAttribute('aria-valuemax', String(totalQ));
      track.setAttribute('aria-valuenow', String(step));
    }

    var bar = $('#sesi-progress-bar');
    if (bar) bar.style.width = Math.round((step / totalQ) * 100) + '%';

    var tag = $('#q-tag');
    if (tag) {
      if (q.activity) {
        tag.textContent = q.activity;
        tag.classList.remove('hidden');
      } else {
        tag.textContent = '';
        tag.classList.add('hidden');
      }
    }

    var qText = $('#q-text');
    if (qText) qText.textContent = q.text;

    renderQuestionVisual(q);

    var storyBox = $('#story-box');
    var storyText = $('#story-text');
    var storyContent = q.story || mod.story || '';
    if (storyBox && storyText) {
      if (storyContent) {
        storyText.textContent = storyContent;
        storyBox.classList.remove('hidden');
      } else {
        storyText.textContent = '';
        storyBox.classList.add('hidden');
      }
    }

    renderOptionsArea(q);
    syncCheckButton(q);

    closeSheet();
    refreshStars();

    if (state.settings.autoRepeat && hasGesture) {
      window.setTimeout(function () {
        if (currentScreen === 'sesi') playVoice('q-' + q.id, q.say || q.text);
      }, 280);
    }
  }

  function selectOption(index) {
    var q = currentQuestion();
    if (!q || q.type !== 'choice') return;
    var opt = q.options[index];
    if (opt == null) return;
    var value = typeof opt === 'string' ? opt : opt.label;

    session.selected = value;

    $$('#options .option').forEach(function (btn) {
      var on = parseInt(btn.getAttribute('data-index'), 10) === index;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    syncCheckButton(q);
  }

  function isAnswerCorrect(q) {
    if (q.type === 'read') return true;
    if (q.type === 'arrange') {
      var built = session.arranged.map(function (idx) {
        return q.tiles[idx];
      }).join(q.joiner != null ? q.joiner : '');
      return built === q.answer;
    }
    if (q.type === 'group') {
      return q.items.every(function (item) {
        return session.groups[item.id] === item.bucket;
      });
    }
    return session.selected === q.answer;
  }

  function checkAnswer() {
    var q = currentQuestion();
    if (!q) return;

    if (q.type === 'choice' && session.selected == null) {
      toast('Pilih dulu salah satu jawabannya, ya.');
      return;
    }
    if (q.type === 'arrange' && session.arranged.length !== q.tiles.length) {
      toast('Susun semua kepingannya dulu, ya.');
      return;
    }
    if (q.type === 'group' && !q.items.every(function (item) { return !!session.groups[item.id]; })) {
      toast('Masukkan semua kata ke kelompoknya, ya.');
      return;
    }

    if (isAnswerCorrect(q)) {
      var gain = session.tried ? 1 : 2;
      session.earned += gain;
      refreshStars();
      playCorrectSound();
      showSheet('correct', q);
    } else {
      session.tried = true;
      tone(392, 0.12);
      showSheet('retry', q);
    }
  }

  function addDayStars(amount) {
    var key = dayKey();
    state.days[key] = clampInt(state.days[key], 0, 200, 0) + amount;
  }

  function nextQuestion() {
    if (!sheetOpen) return;
    stopVoiceRead();
    closeSheet();
    var mod = MODULES[session.module - 1];
    session.index += 1;
    if (session.index >= mod.questions.length) {
      finishSession();
      return;
    }
    session.tried = false;
    resetQuestionAnswerState(currentQuestion());
    renderQuestion();
  }

  function finishSession() {
    var previous = state.modulePoints[session.module] || 0;
    var best = Math.max(previous, session.earned);
    var delta = best - previous;

    state.modulePoints[session.module] = best;
    state.stars += delta;
    if (delta > 0) addDayStars(delta);

    var unlockedNew = session.module === state.completed + 1;
    if (unlockedNew) state.completed = session.module;
    saveState();
    refreshStars();
    closeSheet();
    stopVoice();
    stopVoiceRead();
    show('peta');

    if (unlockedNew) {
      startUnlockWalk(session.module);
    } else {
      mapLocked = false;
      toast('Latihan selesai!');
    }
  }

  /* ---------------------------------------------------------
     12. SHEET UMPAN BALIK
     --------------------------------------------------------- */
  function showSheet(kind, q) {
    var backdrop = $('#sheet-backdrop');
    var sheet = $('#sheet');
    var card = $('#sheet-card');
    if (!backdrop || !sheet || !card) return;

    var titleEl = $('#sheet-title');
    var bodyEl = $('#sheet-body');
    var dee = $('#sheet-dee');
    var actions = $('#sheet-actions');

    if (kind === 'correct') {
      card.classList.remove('is-retry');
      if (dee) dee.src = 'img/kit/dee-senang.png';
      if (titleEl) titleEl.textContent = 'Hebat!';
      if (bodyEl) bodyEl.textContent = q.explain || '';
      if (actions) {
        actions.innerHTML =
          '<button type="button" class="btn-primary w-full" data-action="next">Lanjut</button>';
      }
    } else {
      card.classList.add('is-retry');
      if (dee) dee.src = 'img/kit/dee-kaget.png';
      if (titleEl) titleEl.textContent = 'Hampir!';
      if (bodyEl) bodyEl.textContent = q.hint || '';
      if (VOICE.enabled) playVoice('salah', '');
      if (actions) {
        actions.innerHTML =
          '<button type="button" class="btn-primary w-full" data-action="listen-question">Dengarkan</button>' +
          '<button type="button" class="btn-ghost w-full mt-2" data-action="retry">Coba lagi</button>';
      }
    }

    backdrop.classList.add('is-open');
    sheet.classList.add('is-open');
    sheetOpen = true;
    card.focus({ preventScroll: true });
  }

  function closeSheet() {
    var backdrop = $('#sheet-backdrop');
    var sheet = $('#sheet');
    if (backdrop) backdrop.classList.remove('is-open');
    if (sheet) sheet.classList.remove('is-open');
    sheetOpen = false;
  }

  function retryQuestion() {
    stopVoiceRead();
    closeSheet();
    var q = currentQuestion();
    resetQuestionAnswerState(q);
    if (q) {
      renderOptionsArea(q);
      syncCheckButton(q);
    }
  }

  /* ---------------------------------------------------------
     13. PENGATURAN
     --------------------------------------------------------- */
  function applySettings() {
    var s = state.settings;
    document.documentElement.setAttribute('data-scale', s.scale);
    document.documentElement.setAttribute('data-read-font', s.font || 'easy');
    document.body.classList.toggle('reduce-motion', s.reduceMotion);
    document.body.classList.toggle('high-contrast', s.highContrast);
  }

  function renderSettings() {
    var s = state.settings;

    $$('#set-scale [data-scale]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-scale') === s.scale ? 'true' : 'false');
    });
    $$('#set-speed [data-speed]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-speed') === s.speed ? 'true' : 'false');
    });
    $$('#set-font [data-font]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-font') === (s.font || 'easy') ? 'true' : 'false');
    });

    $$('[data-setting]').forEach(function (btn) {
      var key = btn.getAttribute('data-setting');
      btn.setAttribute('aria-checked', s[key] ? 'true' : 'false');
    });

    var preview = $('#set-preview');
    if (preview) preview.style.fontSize = s.scale === 'sm' ? '18px' : s.scale === 'lg' ? '24px' : '20px';
  }

  function toggleSetting(key) {
    if (!(key in state.settings)) return;
    state.settings[key] = !state.settings[key];
    applySettings();
    renderSettings();
    saveState();
  }

  function setScale(value) {
    state.settings.scale = value === 'sm' || value === 'lg' ? value : 'md';
    applySettings();
    renderSettings();
    saveState();
  }

  function setFont(value) {
    state.settings.font = value === 'arial' || value === 'verdana' ? value : 'easy';
    applySettings();
    renderSettings();
    saveState();
  }

  function setSpeed(value) {
    state.settings.speed = value === 'slow' ? 'slow' : 'normal';
    renderSettings();
    saveState();
  }

  /* ---------------------------------------------------------
     14. MODAL
     --------------------------------------------------------- */
  function openModal(html) {
    var modal = $('#modal');
    var card = $('#modal-card');
    var body = $('#modal-body');
    if (!modal || !body) return;
    body.innerHTML = html;
    modal.classList.add('is-open');
    if (card) card.focus({ preventScroll: true });
  }

  function closeModal() {
    var modal = $('#modal');
    if (modal) modal.classList.remove('is-open');
  }

  function openAvatarModal() {
    var p = state.profile;
    if (!p) return;
    openModal(
      '<p class="modal-title">Ganti avatar</p>' +
      '<div id="modal-avatars" class="avatar-grid mb-3" role="radiogroup" aria-label="Pilihan avatar">' + renderAvatarMarkup(p.avatar, 'modal-avatar') + '</div>' +
      '<button type="button" class="btn-primary w-full mt-2" data-action="save-avatar">Simpan</button>' +
      '<button type="button" class="btn-ghost w-full mt-2" data-action="close-modal">Batal</button>'
    );
  }

  function openAbout() {
    openModal(
      '<h2 class="modal-title">Tentang Duolexia</h2>' +
      '<p class="t-body text-ink modal-copy">Duolexia membantu anak usia 6â€“8 tahun berlatih membaca lewat enam modul terstruktur: mengenal huruf, kesadaran bunyi, suku kata, pola kata, kelancaran membaca, dan pemahaman cerita.</p>' +
      '<p class="t-body text-muted modal-copy">Setiap soal dilengkapi audio dan aktivitas interaktif, tanpa batas waktu yang menekan. Bintang hanya untuk memberi semangat.</p>' +
      '<p class="modal-version">Versi 1.0 Â· Bahasa Indonesia</p>' +
      '<button type="button" class="btn-primary w-full" data-action="close-modal"><span>Mengerti</span></button>'
    );
  }

  function openDeleteModal() {
    openModal(
      '<h2 class="modal-title">Hapus profil?</h2>' +
      '<p class="t-body text-ink modal-copy">Nama, avatar, bintang, dan riwayat latihan akan dihapus dari perangkat ini.</p>' +
      '<button type="button" class="btn-primary btn-danger w-full" data-action="confirm-delete"><span>Ya, hapus</span></button>' +
      '<button type="button" class="btn-ghost w-full mt-2" data-action="close-modal">Batal</button>'
    );
  }

  function deleteProfile() {
    window.clearTimeout(walkTimer);
    walkTimer = null;
    mapLocked = false;
    stopVoice();
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      /* abaikan */
    }
    state = deepCopy(DEFAULT_STATE);
    applySettings();
    closeModal();
    renderProfileChrome();
    openLogin('create');
    toast('Profil dihapus.');
  }

  /* ---------------------------------------------------------
     15. AKSI
     --------------------------------------------------------- */
  /* ---------------------------------------------------------
     PINDAI BACAAN (kamera + OCR)
     --------------------------------------------------------- */
  var scanStream = null;
  var scanWorker = null;
  var scanText = '';
  var scanFileBound = false;

  function setScanStatus(msg) {
    var el = $('#scan-status');
    if (el) el.textContent = msg;
  }

  function bindScanFile() {
    if (scanFileBound) return;
    var input = $('#scan-file');
    if (!input) return;
    scanFileBound = true;
    input.addEventListener('change', function (event) {
      var file = event.target.files && event.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        if (typeof reader.result !== 'string') return;
        showScanPhoto(reader.result);
        stopScanCamera();
        runOcr(reader.result);
      };
      reader.readAsDataURL(file);
      event.target.value = '';
    });
  }

  function startScan() {
    scanText = '';
    var result = $('#scan-result');
    if (result) result.classList.add('is-hidden');
    var photo = $('#scan-photo');
    if (photo) {
      photo.classList.add('is-hidden');
      photo.removeAttribute('src');
    }
    var video = $('#scan-video');
    if (video) video.classList.remove('is-hidden');
    setScanStatus('Arahkan kamera ke bacaan');
    bindScanFile();
    startScanCamera();
  }

  function stopScan() {
    stopScanCamera();
  }

  async function startScanCamera() {
    stopScanCamera();
    var video = $('#scan-video');
    if (!video) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setScanStatus('Kamera tidak tersedia. Pilih foto.');
      return;
    }
    try {
      scanStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      });
      video.srcObject = scanStream;
      var played = video.play();
      if (played && played.catch) played.catch(function () {});
      setScanStatus('Arahkan kamera ke bacaan, lalu tekan Ambil');
    } catch (err) {
      setScanStatus('Kamera tidak bisa dibuka. Pilih foto.');
    }
  }

  function stopScanCamera() {
    if (scanStream) {
      scanStream.getTracks().forEach(function (track) {
        try { track.stop(); } catch (err) {}
      });
      scanStream = null;
    }
    var video = $('#scan-video');
    if (video) video.srcObject = null;
  }

  function showScanPhoto(src) {
    var video = $('#scan-video');
    if (video) video.classList.add('is-hidden');
    var photo = $('#scan-photo');
    if (photo) {
      photo.src = src;
      photo.classList.remove('is-hidden');
    }
  }

  function captureScan() {
    var video = $('#scan-video');
    if (!video || !video.videoWidth) {
      toast('Kamera belum siap. Pilih foto.');
      return;
    }
    var canvas = document.createElement('canvas');
    var crop = 0.1; /* samakan dengan bingkai panduan 10% */
    var sx = video.videoWidth * crop;
    var sy = video.videoHeight * crop;
    var sw = video.videoWidth * (1 - crop * 2);
    var sh = video.videoHeight * (1 - crop * 2);
    var maxSide = 2000;
    var scale = Math.min(1, maxSide / Math.max(sw, sh));
    canvas.width = Math.max(1, Math.round(sw * scale));
    canvas.height = Math.max(1, Math.round(sh * scale));
    canvas.getContext('2d').drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    var data = canvas.toDataURL('image/jpeg', 0.95);
    showScanPhoto(data);
    stopScanCamera();
    runOcr(data);
  }

  function loadScriptOnce(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = function () { resolve(); };
      script.onerror = function () { reject(new Error('gagal memuat')); };
      document.head.appendChild(script);
    });
  }

  async function getOcrWorker() {
    if (scanWorker) return scanWorker;
    if (!window.Tesseract) {
      await loadScriptOnce('vendor/tesseract/tesseract.min.js');
    }
    if (!window.Tesseract) throw new Error('OCR tidak tersedia');
    var logger = function (m) {
      if (!m || !m.status) return;
      var pct = m.progress ? ' ' + Math.round(m.progress * 100) + '%' : '';
      setScanStatus(m.status + pct);
    };
    var options = {
      workerPath: 'vendor/tesseract/worker.min.js',
      corePath: 'vendor/tesseract/',
      langPath: 'vendor/tesseract/lang',
      gzip: true,
      logger: logger
    };
    try {
      scanWorker = await window.Tesseract.createWorker('ind', 1, options);
    } catch (err) {
      scanWorker = await window.Tesseract.createWorker('eng', 1, options);
    }
    /* Setelan halaman bacaan: satu blok teks, spasi dipertahankan. */
    try {
      await scanWorker.setParameters({
        tessedit_pageseg_mode: '6',
        preserve_interword_spaces: '1',
        user_defined_dpi: '300'
      });
    } catch (err) { /* abaikan bila versi Tesseract berbeda */ }
    return scanWorker;
  }

  function preprocessImage(source) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        try {
          var maxSide = 2200;
          var scale = Math.min(1.55, maxSide / Math.max(img.width, img.height));
          var w = Math.max(1, Math.round(img.width * scale));
          var h = Math.max(1, Math.round(img.height * scale));
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, w, h);

          var imageData = ctx.getImageData(0, 0, w, h);
          var px = imageData.data;
          var total = w * h;
          var hist = new Uint32Array(256);
          var gray = new Uint8Array(total);

          for (var i = 0, j = 0; i < px.length; i += 4, j++) {
            var v = (px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114) | 0;
            gray[j] = v;
            hist[v]++;
          }

          /* regangkan kontras memakai persentil 2%–98% */
          var lo = 0;
          var hi = 255;
          var acc = 0;
          for (var a = 0; a < 256; a++) {
            acc += hist[a];
            if (acc >= total * 0.02) { lo = a; break; }
          }
          acc = 0;
          for (var b = 255; b >= 0; b--) {
            acc += hist[b];
            if (acc >= total * 0.02) { hi = b; break; }
          }
          if (hi - lo < 24) { lo = 0; hi = 255; }
          var range = hi - lo;
          for (var k = 0; k < total; k++) {
            var val = ((gray[k] - lo) * 255) / range;
            val = (val - 128) * 1.06 + 128;
            val = val < 0 ? 0 : val > 255 ? 255 : val;
            var o = k * 4;
            px[o] = val;
            px[o + 1] = val;
            px[o + 2] = val;
            px[o + 3] = 255;
          }
          ctx.putImageData(imageData, 0, 0);
          resolve(canvas.toDataURL('image/jpeg', 0.95));
        } catch (err) {
          resolve(source);
        }
      };
      img.onerror = function () { resolve(source); };
      img.src = source;
    });
  }

  async function runOcr(source) {
    setScanStatus('Menyiapkan gambar...');
    try {
      var prepared = await preprocessImage(source);
      setScanStatus('Membaca teks...');
      var worker = await getOcrWorker();
      var result = await worker.recognize(prepared);
      var text = (result && result.data && result.data.text ? result.data.text : '')
        .replace(/\r/g, '')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{2,}/g, '\n')
        .trim();
      if (!text) {
        setScanStatus('Teks belum terbaca. Coba foto lebih dekat.');
        return;
      }
      scanText = text;
      var el = $('#scan-text');
      if (el) el.textContent = text;
      var box = $('#scan-result');
      if (box) box.classList.remove('is-hidden');
      setScanStatus('Selesai');
    } catch (err) {
      setScanStatus('Gagal membaca. Coba foto lebih dekat dan terang.');
      toast('Coba lagi dengan foto yang lebih jelas.');
    }
  }

  function listenScan() {
    if (scanText) speak(scanText, true);
  }

  var ACTIONS = {
    'tab': function (el) {
      show(el.getAttribute('data-tab'));
    },
    'speak-screen': function (el) {
      var voice = el.getAttribute('data-voice') || '';
      var say = el.getAttribute('data-say') || '';
      playVoice(voice, say);
    },
    'open-module': function (el) {
      if (mapRevealLocked) return;
      if (el.getAttribute('data-locked')) {
        toast('Selesaikan modul sebelumnya dulu ya!');
        return;
      }
      openModule(el.getAttribute('data-module'));
    },
    'login-value': function (el) {
      var value = el.getAttribute('data-value');
      if (value === 'other') {
        draft.other = true;
        renderAgeOptions();
        var ageInput = $('#age-custom-input');
        if (ageInput) ageInput.focus();
      } else {
        draft.other = false;
        draft.value = clampInt(value, 6, 8, 7);
        renderAgeOptions();
      }
      syncLoginButton();
    },
    'login-avatar': function (el) {
      draft.avatar = clampInt(el.getAttribute('data-avatar'), 1, AVATARS.length, 1);
      renderAvatarChoices();
      syncLoginButton();
    },
    'submit-login': function () {
      submitLogin();
    },
    'cancel-edit': function () {
      show('profil');
    },
    'edit-profile': function () {
      openLogin('edit');
    },
    'open-settings': function () {
      renderSettings();
      show('pengaturan');
    },
    'back-profil': function () {
      show('profil');
    },
    'set-scale': function (el) {
      setScale(el.getAttribute('data-scale'));
    },
    'open-scan': function () {
      show('pindai');
    },
    'close-scan': function () {
      show('peta');
    },
    'scan-capture': function () {
      captureScan();
    },
    'scan-again': function () {
      startScan();
    },
    'scan-listen': function () {
      listenScan();
    },
    'set-font': function (el) {
      setFont(el.getAttribute('data-font'));
    },
    'set-speed': function (el) {
      setSpeed(el.getAttribute('data-speed'));
    },
    'toggle-setting': function (el) {
      toggleSetting(el.getAttribute('data-setting'));
    },
    'change-avatar': function () {
      openAvatarModal();
    },
    'modal-avatar': function (el) {
      var id = clampInt(el.getAttribute('data-avatar'), 1, AVATARS.length, 1);
      $$('#modal-avatars .avatar-choice').forEach(function (btn) {
        btn.setAttribute('aria-checked', btn.getAttribute('data-avatar') === String(id) ? 'true' : 'false');
      });
    },
    'save-avatar': function () {
      var selected = $('#modal-avatars .avatar-choice[aria-checked="true"]');
      if (selected && state.profile) {
        state.profile.avatar = clampInt(selected.getAttribute('data-avatar'), 1, AVATARS.length, 1);
        saveState();
        renderProfileChrome();
        renderProfil();
        toast('Avatar diperbarui.');
      }
      closeModal();
    },
    'close-modal': function () {
      closeModal();
    },
    'about': function () {
      openAbout();
    },
    'delete-profile': function () {
      openDeleteModal();
    },
    'confirm-delete': function () {
      deleteProfile();
    },
    'select': function (el) {
      selectOption(clampInt(el.getAttribute('data-index'), 0, 5, 0));
    },
    'arrange-pick': function (el) {
      var q = currentQuestion();
      if (!q || q.type !== 'arrange') return;
      var tileIdx = clampInt(el.getAttribute('data-tile'), 0, q.tiles.length - 1, 0);
      if (session.arranged.indexOf(tileIdx) !== -1) return;
      session.arranged.push(tileIdx);
      renderOptionsArea(q);
      syncCheckButton(q);
    },
    'arrange-remove': function (el) {
      var q = currentQuestion();
      if (!q || q.type !== 'arrange') return;
      var slot = clampInt(el.getAttribute('data-slot'), 0, q.tiles.length - 1, 0);
      if (slot >= session.arranged.length) return;
      session.arranged.splice(slot, 1);
      renderOptionsArea(q);
      syncCheckButton(q);
    },
    'group-select': function (el) {
      var q = currentQuestion();
      if (!q || q.type !== 'group') return;
      session.activeItem = el.getAttribute('data-item');
      renderOptionsArea(q);
    },
    'group-drop': function (el) {
      var q = currentQuestion();
      if (!q || q.type !== 'group') return;
      var bucketId = el.getAttribute('data-bucket');
      if (!session.activeItem || !bucketId) return;
      session.groups[session.activeItem] = bucketId;
      renderOptionsArea(q);
      syncCheckButton(q);
    },
    'group-remove': function (el, event) {
      if (event) event.stopPropagation();
      var q = currentQuestion();
      if (!q || q.type !== 'group') return;
      var itemId = el.getAttribute('data-item');
      delete session.groups[itemId];
      session.activeItem = itemId;
      renderOptionsArea(q);
      syncCheckButton(q);
    },
    'speak-word': function (el) {
      var q = currentQuestion();
      if (!q || !q.readText) return;
      var words = q.readText.split(/\s+/);
      var idx = clampInt(el.getAttribute('data-word-idx'), 0, words.length - 1, 0);
      speak(words[idx], true);
    },
    'check': function () {
      checkAnswer();
    },
    'next': function () {
      nextQuestion();
    },
    'retry': function () {
      retryQuestion();
    },
    'voice-read': function () {
      startVoiceRead();
    },
    'listen-question': function () {
      var q = currentQuestion();
      if (q) playVoice('q-' + q.id, q.say || q.text);
    },
    'listen-story': function () {
      var mod = MODULES[session.module - 1];
      var q = currentQuestion();
      var text = (q && q.story) || (mod && mod.story);
      if (text) playVoice(q ? 'q-' + q.id : 'story-' + mod.n, text);
    },
    'close-session': function () {
      stopVoice();
      stopVoiceRead();
      show('peta');
      toast('Latihan dijeda, ayo lanjut nanti ya.');
    }
  };

  document.addEventListener('click', function (event) {
    var el = event.target.closest ? event.target.closest('[data-action]') : null;
    if (!el) return;
    var action = el.getAttribute('data-action');
    var fn = ACTIONS[action];
    if (!fn) return;
    event.preventDefault();
    fn(el, event);
  });

  function markGesture() {
    hasGesture = true;
    unlockAudio();
  }
  document.addEventListener('pointerdown', markGesture, { passive: true });
  document.addEventListener('touchstart', markGesture, { passive: true });
  document.addEventListener('click', markGesture);

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    var el = event.target && event.target.closest ? event.target.closest('[data-action][role="button"]') : null;
    if (!el) return;
    event.preventDefault();
    el.click();
  });

  /* input nama */
  document.addEventListener('input', function (event) {
    if (event.target && event.target.id === 'name-input') {
      draft.name = event.target.value;
      syncLoginButton();
    }
    if (event.target && event.target.id === 'age-custom-input') {
      var digits = String(event.target.value || '').replace(/[^0-9]/g, '').slice(0, 3);
      if (digits !== event.target.value) event.target.value = digits;
      draft.otherValue = digits;
      syncLoginButton();
    }
  });

  /* ketuk latar sheet / modal untuk menutup */
  document.addEventListener('click', function (event) {
    if (event.target && event.target.id === 'sheet-backdrop') closeSheet();
    if (event.target && event.target.id === 'modal') closeModal();
  });

  /* keyboard */
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (sheetOpen) {
      closeSheet();
      return;
    }
    var modal = $('#modal');
    if (modal && modal.classList.contains('is-open')) closeModal();
  });

  /* ---------------------------------------------------------
     16. SELFTEST (hanya dengan ?selftest=1)
     --------------------------------------------------------- */
  function runSelfTest() {
    var out = [];
    function check(name, condition) {
      out.push((condition ? 'PASS' : 'FAIL') + ' â€” ' + name);
    }

    try {
      check('dayKey format', /^\d{4}-\d{2}-\d{2}$/.test(dayKey()));
      check('data 6 modul sesuai PDF', MODULES.length === 6 && MODULES[0].title === 'Petualangan Huruf' && MODULES[5].title === 'Petualangan Cerita');
      check('total 30 soal sesuai PDF', MODULES.reduce(function (sum, m) { return sum + m.questions.length; }, 0) === 30);
      check('setiap soal valid', MODULES.every(function (m) {
        return m.questions.every(function (q) {
          if (q.type === 'choice') {
            var labels = q.options.map(function (o) { return typeof o === 'string' ? o : o.label; });
            return labels.length >= 2 && labels.indexOf(q.answer) !== -1;
          }
          if (q.type === 'arrange') return Array.isArray(q.tiles) && q.tiles.length >= 3 && !!q.answer;
          if (q.type === 'group') return Array.isArray(q.buckets) && Array.isArray(q.items) && q.items.length >= 2;
          if (q.type === 'read') return !!q.readText;
          return false;
        });
      }));

      var input = $('#name-input');
      var btn = $('#btn-login');
      check('login: tombol awal nonaktif', btn && btn.disabled === true);

      check('login: pilihan usia 6 7 8 + lainnya', $$('#age-options .age-card').length === 4);
      var otherAgeBtn = $('#age-options [data-value="other"]');
      if (otherAgeBtn) otherAgeBtn.click();
      var ageInput = $('#age-custom-input');
      check('login: opsi lainnya membuka input usia', !!(ageInput && !$('#age-custom-wrap').classList.contains('hidden')));
      if (ageInput) {
        ageInput.value = '9';
        ageInput.dispatchEvent(new Event('input', { bubbles: true }));
      }

      if (input) {
        input.value = 'Uji';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
      check('login: nama 3 huruf belum aktif tanpa avatar', btn && btn.disabled === true);

      var avatarBtn = $('#avatar-grid [data-avatar="1"]');
      if (avatarBtn) avatarBtn.click();
      check('login: tombol aktif setelah nama + avatar', btn && btn.disabled === false);

      if (btn) btn.click();
      check('login: masuk ke peta', currentScreen === 'peta');
      check('login: profil tersimpan', state.profile && state.profile.name === 'Uji');
      check('login: usia lainnya tersimpan', state.profile && state.profile.value === 9);
      check('peta: sapaan nama anak', $('#peta-greeting').textContent === 'Halo, Uji!');

      document.body.classList.add('reduce-motion');
      openModule(1);
      check('sesi: layar aktif', currentScreen === 'sesi');
      check('sesi: progress aria-valuemax 5', $('#sesi-progress-track').getAttribute('aria-valuemax') === '5');
      check('sesi: tag aktivitas tampil', $('#q-tag').textContent === 'Memilih huruf');

      var q = currentQuestion();
      var idx = q.options.map(function (o) { return o.label; }).indexOf(q.answer);
      var optionBtn = $('#options .option[data-index="' + idx + '"]');
      if (optionBtn) optionBtn.click();
      check('sesi: opsi terpilih', session.selected === q.answer && $$('#options .option[aria-pressed="true"]').length === 1);

      var checkBtn = $('#btn-check');
      if (checkBtn) checkBtn.click();
      check('sesi: umpan balik benar muncul', sheetOpen === true && !!$('#sheet-actions [data-action="next"]'));

      var nextBtn = $('#sheet [data-action="next"]');
      if (nextBtn) nextBtn.click();
      check('sesi: lanjut ke soal 2', session.index === 1 && $('#sesi-progress-track').getAttribute('aria-valuenow') === '2');

      for (var step = 0; step < MODULES[0].questions.length - 1; step++) {
        var qq = currentQuestion();
        var ii = qq.options.map(function (o) { return o.label; }).indexOf(qq.answer);
        var ob = $('#options .option[data-index="' + ii + '"]');
        if (ob) ob.click();
        var cb = $('#btn-check');
        if (cb) cb.click();
        var nb = $('#sheet [data-action="next"]');
        if (nb) nb.click();
      }

      check('selesai: kembali ke peta', currentScreen === 'peta');
      check('selesai: modul 1 terbuka', state.completed === 1);
      check('sesi: bintang bertambah', state.stars === 10);

      // Uji modul 2: mengelompokkan bunyi (DB04) & menyusun bunyi (DB05)
      openModule(2);
      session.index = 3;
      resetQuestionAnswerState(currentQuestion());
      renderQuestion();
      check('db04: UI kelompokkan bunyi tampil', $$('#options .bucket-card').length === 2);
      session.groups = { mata: 'm', meja: 'm', bola: 'b' };
      check('db04: jawaban kelompokkan benar', isAnswerCorrect(currentQuestion()));

      session.index = 4;
      resetQuestionAnswerState(currentQuestion());
      renderQuestion();
      check('db05: UI susun bunyi tampil', $$('#options .tile-btn').length === 4);
      [1, 3, 0, 2].forEach(function (t) {
        var tb = $('#options .tile-btn[data-tile="' + t + '"]');
        if (tb) tb.click();
      });
      check('db05: susunan /s/ /a/ /p/ /i/ benar', isAnswerCorrect(currentQuestion()));

      // Uji modul 5: aktivitas membaca (DM01)
      state.completed = 4;
      openModule(5);
      check('dm01: kata BUKU tampil & tombol langsung aktif', $$('.read-word').length === 1 && $('#btn-check').disabled === false);

      // Uji modul 6: cerita per soal (PC01)
      state.completed = 5;
      openModule(6);
      check('pc01: kotak bacaan tampil', !$('#story-box').classList.contains('hidden') && $('#story-text').textContent === MODULES[5].questions[0].story);

      document.body.classList.remove('reduce-motion');
      state.completed = 1;
      show('peta');
      check('peta: modul 2 aktif', $$('#path .is-active').length === 1);
      show('latihan');
      check('latihan: 6 baris modul', $$('#lat-skills [data-module]').length === 6);
      show('hadiah');
      check('hadiah: 4 lencana', $$('#badges .badge-tile').length === 4);
      show('profil');
      check('profil: nama tampil', $('#profil-name').textContent === 'Uji');

      openDeleteModal();
      check('modal: hapus profil pakai btn-ghost', !!$('#modal .btn-ghost') && !!$('#modal .btn-danger'));
      closeModal();
    } catch (err) {
      out.push('ERROR â€” ' + (err && err.message ? err.message : String(err)));
    }

    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      /* ignore */
    }

    var pre = document.createElement('pre');
    pre.id = 'selftest-output';
    pre.style.cssText = 'position:fixed;left:0;top:0;z-index:9999;background:#fff;font-size:10px;padding:4px;white-space:pre-wrap;max-width:100%';
    pre.textContent = out.join('\n');
    document.body.appendChild(pre);
  }

  /* ---------------------------------------------------------
     17. INIT
     --------------------------------------------------------- */
  function init() {
    applySettings();
    renderProfileChrome();
    refreshStars();

    var yearEl = $('#app-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    if (state.profile) {
      renderPeta();
      show('peta');
      playMapReveal(); /* buka aplikasi dengan profil tersimpan = sesi baru */
    } else {
      openLogin('create');
    }

    if (TEST_MODE) {
      window.setTimeout(runSelfTest, 60);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Service worker hanya didaftarkan lewat http(s); membuka file:// tetap aman.
  if ('serviceWorker' in navigator && window.location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      try {
        navigator.serviceWorker.register('sw.js').catch(function () {});
      } catch (err) {
        /* abaikan: PWA opsional */
      }
    });
  }
})();
