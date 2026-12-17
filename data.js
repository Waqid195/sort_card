// =========================================================
// KONFIGURASI GAME CARD SORT & SOAL TES LITERASI SAINS
// =========================================================

// Tempel Web App URL dari hasil deploy Code.gs (akhiran /exec)
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyF9nUkV8NUjHE7_GhN_EeLeLFzk6_ABbra2GtEuDFBN1G_rx4YATabDhA7U0eg86Q/exec';

// true  = tampilkan gambar PNG dari folder images/kartu/
// false = tampilkan kartu teks + rumus kimia
const USE_CARD_IMAGES = true;

// Daftar seluruh kartu & nama file gambar (sesuai isi card-sort revisi/images/kartu/)
const KATALOG_KARTU = {
  aluminium: { nama: 'Aluminium', rumus: '(Al)', gambar: 'images/kartu/alumunium.png' },
  seng: { nama: 'Seng', rumus: '(Zn)', gambar: 'images/kartu/seng.png' },
  air: { nama: 'Air', rumus: '(H<sub>2</sub>O)', gambar: 'images/kartu/air.png' },
  belerang: { nama: 'Belerang', rumus: '(S)', gambar: 'images/kartu/belerang.png' },
  udara: { nama: 'Udara', rumus: '', gambar: 'images/kartu/udara.png' },
  perak: { nama: 'Perak', rumus: '(Ag)', gambar: 'images/kartu/perak.png' },
  airGula: { nama: 'Air Gula', rumus: '', gambar: 'images/kartu/air-gula.png' },
  tembaga: { nama: 'Tembaga', rumus: '(Cu)', gambar: 'images/kartu/tembaga.png' },
  gulaPasir: { nama: 'Gula Pasir', rumus: '(C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>)', gambar: 'images/kartu/gula-pasir.png' },
  airGaram: { nama: 'Air Garam', rumus: '', gambar: 'images/kartu/air-garam.png' },
  silikon: { nama: 'Si (Silikon)', rumus: '', gambar: 'images/kartu/silikon.png' },
  besi: { nama: 'Besi', rumus: '(Fe)', gambar: 'images/kartu/besi.png' },
  susu: { nama: 'Susu', rumus: '', gambar: 'images/kartu/susu.png' },
  karbonDioksida: { nama: 'Karbon Dioksida', rumus: '(CO<sub>2</sub>)', gambar: 'images/kartu/karbon-dioksida.png' },
  karbon: { nama: 'Karbon', rumus: '(C)', gambar: 'images/kartu/karbon.png' },
  oksigen: { nama: 'Oksigen', rumus: '(O<sub>2</sub>)', gambar: 'images/kartu/oksigen.png' },
  garamDapur: { nama: 'Garam Dapur', rumus: '(NaCl)', gambar: 'images/kartu/garam-dapur.png' },
  etanol: { nama: 'Etanol', rumus: '(C<sub>2</sub>H<sub>5</sub>OH)', gambar: 'images/kartu/etanol.png' },
  emas: { nama: 'Emas', rumus: '(Au)', gambar: 'images/kartu/emas.png' },
  airPasir: { nama: 'Campuran Air dan Pasir', rumus: '', gambar: 'images/kartu/air-pasir.png' },
  urea: { nama: 'Urea', rumus: '(CO(NH<sub>2</sub>)<sub>2</sub>)', gambar: 'images/kartu/urea.png' },
  etana: { nama: 'Etana', rumus: '(C<sub>2</sub>H<sub>6</sub>)', gambar: 'images/kartu/etana.png' },
  asamCuka: { nama: 'Asam Cuka', rumus: '(CH<sub>3</sub>COOH)', gambar: 'images/kartu/asam-cuka.png' },
  bakingSoda: { nama: 'Baking Soda', rumus: '(NaHCO<sub>3</sub>)', gambar: 'images/kartu/baking-soda.png' },
  batuKapur: { nama: 'Batu Kapur', rumus: '(CaCO<sub>3</sub>)', gambar: 'images/kartu/batu-kapur.png' },
  elektrolisis: { nama: 'Elektrolisis', rumus: '', gambar: 'images/kartu/elektrolisis.png' },
  filtrasi: { nama: 'Filtrasi', rumus: '', gambar: 'images/kartu/filtrasi.png' },
  pasirSerbukBesi: { nama: 'Pasir Serbuk Besi', rumus: '', gambar: 'images/kartu/pasir-serbuk-besi.png' },
  kristalisasi: { nama: 'Kristalisasi', rumus: '', gambar: 'images/kartu/kristalisasi.png' },
  distilasi: { nama: 'Distilasi', rumus: '', gambar: 'images/kartu/distilasi.png' },
  kromatografi: { nama: 'Kromatografi', rumus: '', gambar: 'images/kartu/kromotografi.png' },
  kondensasi: { nama: 'Kondensasi', rumus: '', gambar: 'images/kartu/kondensasi.png' },
  sublimasi: { nama: 'Sublimasi', rumus: '', gambar: 'images/kartu/sublimasi.png' }
};

// =========================================================
// DATA 3 PERTEMUAN (CARD SORT + EVALUASI + SOAL LITERASI)
// =========================================================

const DATA_PERTEMUAN = {
  p1: {
    id: 'p1',
    tema: 'biru',
    labelTombol: 'Pertemuan 1: Unsur',
    labelSheet: 'Pertemuan 1: Unsur',
    wadahLabel: 'Unsur',
    wadahImg: 'images/bin-unsur.png',
    bgDepan: 'images/bg_dpn-biru.png',
    targetJumlah: 10,
    instruksi: 'Seret dan cocokkan 10 kartu unsur ke wadah yang benar!',
    deck: [
      'aluminium', 'seng', 'air', 'belerang', 'udara',
      'perak', 'airGula', 'tembaga', 'gulaPasir', 'airGaram',
      'silikon', 'besi', 'susu', 'karbonDioksida', 'karbon',
      'oksigen', 'garamDapur', 'etanol', 'emas', 'airPasir'
    ],
    kunciCardSort: [
      'aluminium', 'seng', 'belerang', 'perak', 'tembaga',
      'silikon', 'besi', 'karbon', 'oksigen', 'emas'
    ],
    evaluasi: [
      {
        judul: 'Unsur (10 kartu):',
        poin: [
          'Aluminium (Al) — unsur logam',
          'Seng (Zn) — unsur logam',
          'Belerang (S) — unsur nonlogam',
          'Perak (Ag) — unsur logam',
          'Tembaga (Cu) — unsur logam',
          'Si (Silikon) — unsur metaloid',
          'Besi (Fe) — unsur logam',
          'Karbon (C) — unsur nonlogam',
          'Oksigen (O<sub>2</sub>) — unsur nonlogam',
          'Emas (Au) — unsur logam'
        ]
      }
    ],
    literasi: [
      {
        indikator: 'Indikator 1: Menjelaskan fenomena secara ilmiah',
        judul: '1. Bacaan: Kabel Listrik dan Panci Masak di Rumah',
        teks: [
          'Saat bermain Game E-Card Sort tadi, kamu sudah mengelompokkan Tembaga (Cu) dan Aluminium (Al) ke dalam kelompok unsur logam. Di kehidupan sehari-hari, bagian dalam kabel listrik biasanya dibuat dari kawat tembaga, sedangkan bagian luarnya dibungkus plastik. Sementara itu, panci masak di dapur banyak terbuat dari aluminium, tetapi pegangannya diberi lapisan kayu atau plastik.'
        ],
        tabel: null,
        pertanyaan: 'Jelaskan mengapa Tembaga (Cu) cocok digunakan sebagai isi kabel listrik dan Aluminium (Al) cocok dijadikan panci masak berdasarkan sifat unsurnya! Mengapa bagian luar kabel dan pegangan panci harus dilapisi plastik atau kayu?'
      },
      {
        indikator: 'Indikator 2: Mengevaluasi dan merancang penyelidikan ilmiah',
        judul: '2. Situasi: Menguji Tiga Sampel Unsur Misterius di Laboratorium',
        teks: [
          'Rani menemukan tiga buah sampel unsur dari kartu permainan E-Card Sort yang labelnya terlepas, yaitu Besi (Fe), Belerang (S), dan Silikon (Si). Di meja laboratorium tersedia baterai, kabel, lampu kecil (rangkaian uji daya hantar listrik), dan palu kecil.'
        ],
        tabel: null,
        pertanyaan: 'Tuliskan langkah-langkah percobaan sederhana yang bisa dilakukan Rani menggunakan alat-alat tersebut untuk membedakan mana unsur logam, nonlogam, dan metaloid (semilogam), beserta ciri hasil yang akan terlihat!'
      },
      {
        indikator: 'Indikator 3: Menafsirkan data dan bukti secara ilmiah',
        judul: '3. Tabel Hasil Pengamatan Empat Unsur pada Kartu Game',
        teks: [
          'Perhatikan data hasil uji sifat fisik empat unsur berikut:'
        ],
        tabel: {
          headers: ['Unsur', 'Sifat Fisik / Hasil Uji', 'Jenis Unsur'],
          rows: [
            ['Unsur P (Emas / Au)', 'Berkilau kuning, mudah ditempa menjadi perhiasan, menghantarkan listrik sangat baik.', 'Logam'],
            ['Unsur Q (Karbon / C - arang)', 'Tidak berkilau, rapuh/hancur saat dipukul, tidak menghantarkan listrik.', 'Non-Logam'],
            ['Unsur R (Silikon / Si)', 'Berkilau keabu-abuan, rapuh seperti kaca, menghantarkan listrik sedang (lebih baik saat suhu naik).', 'Metaloid'],
            ['Unsur S (Oksigen / O₂)', 'Berwujud gas tidak berwarna, tidak menghantarkan listrik.', 'Non-Logam']
          ]
        },
        pertanyaan: 'Berdasarkan data tabel di atas, kelompokkan keempat unsur tersebut ke dalam jenis logam, nonlogam, dan metaloid, lalu jelaskan alasan pengelompokanmu berdasarkan bukti sifat pada tabel!'
      }
    ]
  },

  p2: {
    id: 'p2',
    tema: 'cream',
    labelTombol: 'Pertemuan 2: Senyawa',
    labelSheet: 'Pertemuan 2: Senyawa',
    wadahLabel: 'Senyawa',
    wadahImg: 'images/bin-senyawa.png',
    bgDepan: 'images/bg_dpn-cream.png',
    targetJumlah: 10,
    instruksi: 'Seret dan cocokkan 10 kartu senyawa ke wadah yang benar!',
    deck: [
      'aluminium', 'urea', 'air', 'etana', 'udara',
      'perak', 'airGula', 'tembaga', 'gulaPasir', 'airGaram',
      'silikon', 'asamCuka', 'susu', 'karbonDioksida', 'bakingSoda',
      'batuKapur', 'garamDapur', 'etanol', 'emas', 'airPasir'
    ],
    kunciCardSort: [
      'air', 'karbonDioksida', 'garamDapur', 'gulaPasir', 'etanol',
      'urea', 'etana', 'asamCuka', 'bakingSoda', 'batuKapur'
    ],
    evaluasi: [
      {
        judul: 'Senyawa (10 kartu):',
        poin: [
          'Air (H<sub>2</sub>O)',
          'Karbon Dioksida (CO<sub>2</sub>)',
          'Garam Dapur (NaCl)',
          'Gula Pasir (C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>)',
          'Etanol (C<sub>2</sub>H<sub>5</sub>OH)',
          'Urea (CO(NH<sub>2</sub>)<sub>2</sub>)',
          'Etana (C<sub>2</sub>H<sub>6</sub>)',
          'Asam Cuka (CH<sub>3</sub>COOH)',
          'Baking Soda / Natrium Bikarbonat (NaHCO<sub>3</sub>)',
          'Batu Kapur / Kalsium Karbonat (CaCO<sub>3</sub>)'
        ]
      }
    ],
    literasi: [
      {
        indikator: 'Indikator 1: Menjelaskan fenomena secara ilmiah',
        judul: '1. Bacaan: Unsur Penyusun dan Sifat Garam Dapur (NaCl)',
        teks: [
          'Pada permainan E-Card Sort Pertemuan 2, Garam Dapur (NaCl) masuk ke dalam wadah Senyawa. Garam dapur terbentuk dari gabungan dua unsur kimia, yaitu Natrium (Na) dan Klorin (Cl). Logam Natrium murni sangat reaktif dan bisa meledak jika terkena air, sedangkan gas Klorin berwarna hijau kekuningan dan beracun jika terhirup. Namun, setelah keduanya bereaksi membentuk garam dapur (NaCl), zat barunya aman kita gunakan untuk memasak sehari-hari.'
        ],
        tabel: null,
        pertanyaan: 'Mengapa Garam Dapur (NaCl) tidak meledak saat terkena air dan tidak beracun seperti unsur pembentuknya (Natrium dan Klorin)? Jelaskan kaitannya dengan ciri-ciri senyawa!'
      },
      {
        indikator: 'Indikator 2: Mengevaluasi dan merancang penyelidikan ilmiah',
        judul: '2. Situasi: Percobaan Memanaskan Gula Pasir (C12H22O11)',
        teks: [
          'Di kelas IPA, kelompok Bima ingin membuktikan bahwa Gula Pasir (C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>) adalah sebuah senyawa yang tersusun atas unsur Karbon (C), Hidrogen (H), dan Oksigen (O). Mereka memasukkan satu sendok gula pasir putih ke dalam sendok logam, lalu memanaskannya di atas pembakar spiritus sambil mendekatkan gelas kaca kering di atas uapnya. Setelah beberapa saat, muncul titik-titik air di dinding gelas dan tersisa kerak hitam di sendok.'
        ],
        tabel: null,
        pertanyaan: 'Dalam percobaan tersebut, apa fungsi gelas kaca kering yang didekatkan di atas sendok, dan apa bukti ilmiah yang menunjukkan bahwa gula pasir tersusun atas unsur Karbon, Hidrogen, dan Oksigen?'
      },
      {
        indikator: 'Indikator 3: Menafsirkan data dan bukti secara ilmiah',
        judul: '3. Data Perbandingan Massa Pembentukan Senyawa Air (H2O)',
        teks: [
          'Seorang siswa melakukan tiga kali percobaan mereaksikan gas Hidrogen (H) dan gas Oksigen (O) untuk membentuk senyawa Air (H<sub>2</sub>O). Hasil percobaannya dicatat sebagai berikut:'
        ],
        tabel: {
          headers: [
            'Nomor Percobaan',
            'Massa Hidrogen (H) yang Direaksikan (gram)',
            'Massa Oksigen (O) yang Direaksikan (gram)',
            'Massa Air (H2O) yang Terbentuk (gram)',
            'Massa Zat Sisa (gram)'
          ],
          rows: [
            ['1', '1', '8', '9', '0'],
            ['2', '2', '16', '18', '0'],
            ['3', '3', '16', '18', '1 gram Hidrogen']
          ]
        },
        pertanyaan: 'Berdasarkan data percobaan di atas, berapa perbandingan massa Hidrogen dan Oksigen untuk membentuk Air (H<sub>2</sub>O)? Jelaskan mengapa pada Percobaan 3 hanya terbentuk 18 gram air dan tersisa 1 gram gas Hidrogen!'
      }
    ]
  },

  p3: {
    id: 'p3',
    tema: 'pink',
    labelTombol: 'Pertemuan 3: Campuran & Pemisahan',
    labelSheet: 'Pertemuan 3: Campuran & Pemisahan',
    wadahLabel: 'Campuran & Pemisahan',
    wadahImg: 'images/bin-campuran.png',
    bgDepan: 'images/bg_dpn-pink.png',
    targetJumlah: 10,
    instruksi: 'Seret lalu cocokkan 10 kartu campuran dan pemisahan ke dalam wadah yang benar!',
    deck: [
      'elektrolisis', 'urea', 'filtrasi', 'pasirSerbukBesi', 'udara',
      'perak', 'airGula', 'tembaga', 'gulaPasir', 'airGaram',
      'silikon', 'kristalisasi', 'susu', 'distilasi', 'bakingSoda',
      'batuKapur', 'kromatografi', 'kondensasi', 'emas', 'sublimasi'
    ],
    kunciCardSort: [
      'pasirSerbukBesi', 'udara', 'airGula', 'airGaram', 'susu',
      'filtrasi', 'kristalisasi', 'distilasi', 'kromatografi', 'sublimasi'
    ],
    evaluasi: [
      {
        judul: '5 kartu campuran:',
        poin: [
          'Pasir Serbuk Besi',
          'Udara',
          'Air Gula',
          'Air Garam',
          'Susu'
        ]
      },
      {
        judul: '5 kartu pemisahan campuran:',
        poin: [
          'Filtrasi',
          'Kristalisasi',
          'Distilasi',
          'Kromatografi',
          'Sublimasi'
        ]
      }
    ],
    literasi: [
      {
        indikator: 'Indikator 1: Menjelaskan fenomena secara ilmiah',
        judul: '1. Bacaan: Perbedaan Air Gula dan Campuran Air dengan Pasir',
        teks: [
          "Pada kartu permainan E-Card Sort Pertemuan 3, kartu 'Air Gula' dan kartu 'Campuran Air dan Pasir' sama-sama masuk ke wadah Campuran. Saat satu sendok gula diaduk ke dalam segelas air, butiran gula tampak menghilang dan seluruh air terasa manis merata. Sebaliknya, saat satu sendok pasir diaduk ke dalam segelas air lalu didiamkan, pasir akan mengendap di dasar gelas."
        ],
        tabel: null,
        pertanyaan: "Jelaskan perbedaan jenis campuran antara 'Air Gula' dan 'Campuran Air dan Pasir' berdasarkan penampilan zat setelah dicampur serta kemampuan cahaya/mata membedakan partikel penyusunnya!"
      },
      {
        indikator: 'Indikator 2: Mengevaluasi dan merancang penyelidikan ilmiah',
        judul: '2. Situasi: Memperoleh Garam Bersih dari Garam Kotor Bercampur Pasir',
        teks: [
          'Petani garam di pesisir terkadang memperoleh garam hasil panen yang masih kotor karena tercampur pasir halus. Diketahui sifat kedua bahan tersebut: garam mudah larut dalam air, sedangkan pasir tidak larut dalam air. Selain itu, air mudah menguap jika dipanaskan hingga mendidih, sedangkan garam akan tertinggal sebagai kristal padat.'
        ],
        tabel: null,
        pertanyaan: 'Rancanglah urutan langkah pemisahan campuran yang tepat untuk mendapatkan kembali kristal garam yang bersih dari campuran garam dan pasir, serta sebutkan nama metode pemisahan pada tiap tahapnya!'
      },
      {
        indikator: 'Indikator 3: Menafsirkan data dan bukti secara ilmiah',
        judul: '3. Hasil Uji Kromatografi Kertas pada 3 Tinta Spidol Hitam',
        teks: [
          'Untuk mengetahui apakah tinta spidol hitam merupakan zat tunggal atau campuran, seorang siswa meneteskan tiga merek tinta hitam (X, Y, dan Z) pada kertas saring lalu mencelupkan ujung bawah kertas ke dalam air. Setelah air merambat naik, muncul pola noda warna sebagai berikut:'
        ],
        tabel: {
          headers: ['Merek Tinta', 'Jumlah Noda Warna Terbentuk', 'Detail Hasil Kromatografi'],
          rows: [
            ['Tinta X', '3 noda', 'Terurai menjadi: kuning di bawah, merah di tengah, biru paling atas.'],
            ['Tinta Y', '2 noda', 'Terurai menjadi: merah di bawah, biru paling atas.'],
            ['Tinta Z', '1 noda', 'Hanya menghasilkan 1 noda warna hitam tetap di bagian bawah.']
          ]
        },
        pertanyaan: 'Berdasarkan bukti di atas, tinta manakah yang termasuk campuran dan tinta manakah yang diduga zat tunggal? Jelaskan pula warna komponen mana yang paling mudah larut dan terbawa air!'
      }
    ]
  }
};