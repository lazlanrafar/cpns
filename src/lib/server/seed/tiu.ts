import type { QuestionSeed } from '../../types';

export const TIU_QUESTIONS: QuestionSeed[] = [
  // === TIU VERBAL: ANALOGI KALIMAT (46 - 49) ===
  {
    id: 46,
    section: 'TIU',
    subtopic: 'Verbal - Analogi',
    question:
      'Hubungan makna pada kalimat "Penjahit menggunakan jarum untuk menyambung kain" setara dengan kalimat...',
    options: {
      A: 'Dokter menggunakan rumah sakit untuk memeriksa pasien.',
      B: 'Guru menggunakan murid untuk menjelaskan pelajaran.',
      C: 'Koki menggunakan pisau untuk memotong sayuran.',
      D: 'Sopir menggunakan bensin untuk menyetir mobil.',
      E: 'Pelukis menggunakan pameran untuk menjual lukisan.'
    },
    answer: 'C',
    explanation:
      'Pola kalimat soal adalah [Profesi] menggunakan [alat kerja langsung] untuk [tindakan] terhadap [objek kerja]. "Koki menggunakan pisau untuk memotong sayuran" memiliki hubungan analogi yang persis sama. Opsi A dan E memakai tempat/acara, bukan alat kerja.',
    tip: 'Trik Al Faiz Analogi Kalimat: Ubah kalimat jadi rumus peran [Subjek - Alat - Aksi - Objek], lalu cocokkan 1-lawan-1.'
  },
  {
    id: 47,
    section: 'TIU',
    subtopic: 'Verbal - Analogi',
    question:
      'Hubungan sebab-akibat pada kalimat "Jika kemarau berkepanjangan melanda, debit sungai menyusut sehingga petani gagal panen" setara dengan...',
    options: {
      A: 'Jika listrik padam, warga menyalakan lilin agar rumah tetap terang.',
      B: 'Jika curah hujan ekstrem turun, tanggul jebol sehingga permukiman warga terendam banjir.',
      C: 'Jika siswa rajin berlatih, nilai ujian meningkat sehingga guru memberi pujian.',
      D: 'Jika harga tiket naik, sebagian wisatawan memilih bepergian menggunakan kereta.',
      E: 'Jika perpustakaan diperluas, koleksi buku bertambah meskipun jumlah pengunjung tetap.'
    },
    answer: 'B',
    explanation:
      'Kalimat soal mengikuti rantai sebab-akibat bencana alam: [Cuaca ekstrem] -> [kerusakan/perubahan kondisi fisik alam] -> [dampak kerugian bagi masyarakat]. Opsi B memiliki struktur dan nuansa kausalitas yang persis sejajar.',
    tip: 'Perhatikan arah logika AND/SEHINGGA serta nuansa dampak (negatif-negatif vs positif-positif).'
  },
  {
    id: 48,
    section: 'TIU',
    subtopic: 'Verbal - Analogi',
    question:
      'Kalimat "Katalog memuat daftar buku yang tersusun rapi di perpustakaan" beranalogi dengan...',
    options: {
      A: 'Kamus memuat arti kata yang ditulis oleh para sastrawan.',
      B: 'Resep memuat bahan masakan yang dibeli dari pasar tradisional.',
      C: 'Peta memuat garis lintang yang mengelilingi permukaan bumi.',
      D: 'Menu memuat daftar makanan yang tersedia di restoran.',
      E: 'Tiket memuat nomor kursi yang dicetak sebelum keberangkatan.'
    },
    answer: 'D',
    explanation:
      'Polanya: [Media daftar/indeks] memuat [daftar item layanan/koleksi] yang berada di [lokasi spesifik]. "Menu" (daftar) memuat "makanan" (item) yang tersedia di "restoran" (lokasi).',
    tip: 'Jangan terjebak kata yang mirip tema; fokus pada hubungan fungsi antarunsur kalimat.'
  },
  {
    id: 49,
    section: 'TIU',
    subtopic: 'Verbal - Analogi',
    question:
      'Hubungan pada kalimat "Imunisasi dilakukan sejak dini agar tubuh kebal terhadap penyakit menular" setara dengan...',
    options: {
      A: 'Pencadangan data dilakukan secara berkala agar arsip kantor aman dari risiko kerusakan sistem.',
      B: 'Pemadaman api dilakukan petugas pemadam setelah kobaran api membesar di gudang.',
      C: 'Renovasi gedung dilakukan agar kapasitas ruang rapat menjadi dua kali lipat.',
      D: 'Pemasangan iklan dilakukan terus-menerus agar penjualan produk melampaui target.',
      E: 'Pemeriksaan kesehatan dilakukan setelah pasien merasakan gejala demam tinggi.'
    },
    answer: 'A',
    explanation:
      'Kalimat soal menyatakan tindakan preventif (pencegahan sebelum masalah terjadi) agar terlindungi dari ancaman/risiko. Pencadangan data (backup) berkala adalah tindakan preventif agar arsip terlindungi dari kerusakan sistem.',
    tip: 'Bedakan tindakan preventif (pencegahan) vs kuratif (penanganan setelah kejadian seperti opsi B dan E).'
  },

  // === TIU VERBAL: SILOGISME (50 - 54) ===
  {
    id: 50,
    section: 'TIU',
    subtopic: 'Verbal - Silogisme',
    question:
      'Jika seorang peserta lolos passing grade seluruh subtes SKD, maka ia berhak mengikuti Seleksi Kompetensi Bidang (SKB). Raka tidak berhak mengikuti SKB. Kesimpulan yang paling tepat adalah...',
    options: {
      A: 'Raka tidak mengikuti ujian SKD tahun ini.',
      B: 'Raka hanya gagal pada subtes TIU saja.',
      C: 'Raka lolos passing grade tetapi kalah peringkat.',
      D: 'Sebagian peserta yang tidak ikut SKB lolos passing grade.',
      E: 'Raka tidak lolos passing grade pada seluruh subtes SKD.'
    },
    answer: 'E',
    explanation:
      'Gunakan kaidah Modus Tollens: Premis 1 (P → Q), Premis 2 (~Q), maka kesimpulan sah adalah ~P ("Raka tidak lolos passing grade pada seluruh subtes SKD", artinya minimal ada satu subtes yang tidak lolos PG).',
    tip: 'Modus Tollens: Jika P → Q dan ~Q terjadi, pasti ~P terjadi. Jangan menambah asumsi di luar premis (seperti opsi A, B, C).'
  },
  {
    id: 51,
    section: 'TIU',
    subtopic: 'Verbal - Silogisme',
    question:
      'Semua ASN wajib menjaga netralitas dalam pemilu. Sebagian warga Desa Makmur adalah ASN. Kesimpulan yang sah dari kedua premis tersebut adalah...',
    options: {
      A: 'Semua warga Desa Makmur wajib menjaga netralitas dalam pemilu.',
      B: 'Sebagian warga Desa Makmur wajib menjaga netralitas dalam pemilu.',
      C: 'Sebagian warga Desa Makmur tidak boleh menggunakan hak pilih.',
      D: 'Semua orang yang netral dalam pemilu adalah warga Desa Makmur.',
      E: 'Tidak ada warga Desa Makmur yang menjadi ASN.'
    },
    answer: 'B',
    explanation:
      'Hukum kuantor silogisme: Premis universal ("Semua") + premis partikular ("Sebagian") menghasilkan kesimpulan partikular ("Sebagian"). Karena sebagian warga Desa Makmur adalah ASN dan semua ASN wajib netral, maka sebagian warga Desa Makmur wajib menjaga netralitas.',
    tip: 'Trik cepat Viracun: Semua + Sebagian = Sebagian! Coret kata yang sama ("ASN") lalu gabungkan sisanya.'
  },
  {
    id: 52,
    section: 'TIU',
    subtopic: 'Verbal - Silogisme',
    question:
      'Jika hujan turun deras, jalan protokol mengalami kemacetan. Jika jalan protokol mengalami kemacetan, bus transkota datang terlambat. Hari ini bus transkota tidak datang terlambat. Simpulan yang tepat adalah...',
    options: {
      A: 'Hari ini jalan protokol macet tetapi bus mencari jalur alternatif.',
      B: 'Hari ini hujan turun rintik-rintik di sepanjang jalan protokol.',
      C: 'Hari ini tidak banyak penumpang di halte bus transkota.',
      D: 'Hari ini hujan tidak turun deras.',
      E: 'Jika tidak hujan deras, maka bus transkota pasti tepat waktu.'
    },
    answer: 'D',
    explanation:
      'Silogisme hipotesis: (Hujan deras → Macet) dan (Macet → Bus terlambat) menghasilkan (Hujan deras → Bus terlambat). Dengan fakta ~Bus terlambat (Modus Tollens), maka kesimpulan pasti adalah ~Hujan deras ("Hari ini hujan tidak turun deras").',
    tip: 'Rantai A → B → C jika diketahui ~C, langsung tarik mundur ke ~A!'
  },
  {
    id: 53,
    section: 'TIU',
    subtopic: 'Verbal - Silogisme',
    question:
      'Jika laporan selesai tepat waktu dan disetujui kepala dinas, maka tim mendapatkan penghargaan. Ternyata tim tidak mendapatkan penghargaan. Kesimpulan yang benar adalah...',
    options: {
      A: 'Laporan tidak selesai tepat waktu dan tidak disetujui kepala dinas.',
      B: 'Laporan selesai tepat waktu tetapi kepala dinas sedang dinas luar.',
      C: 'Laporan tidak selesai tepat waktu atau tidak disetujui kepala dinas.',
      D: 'Laporan pasti belum selesai dikerjakan oleh tim.',
      E: 'Kepala dinas menolak seluruh laporan yang masuk.'
    },
    answer: 'C',
    explanation:
      'Bentuk premis: (P ∧ Q) → R. Karena ~R terjadi, maka ~(P ∧ Q). Menurut Hukum De Morgan, ~(P ∧ Q) ≡ (~P ∨ ~Q), yaitu "Laporan tidak selesai tepat waktu ATAU tidak disetujui kepala dinas".',
    tip: 'Hukum De Morgan sering keluar di SKD 2024: Ingkaran dari (P DAN Q) adalah (~P ATAU ~Q)!'
  },
  {
    id: 54,
    section: 'TIU',
    subtopic: 'Verbal - Silogisme',
    question:
      'Tidak ada satu pun peserta yang datang terlambat diperbolehkan masuk ruang ujian CAT. Sebagian peserta sesi pertama datang terlambat. Kesimpulan yang tepat adalah...',
    options: {
      A: 'Sebagian peserta sesi pertama tidak diperbolehkan masuk ruang ujian CAT.',
      B: 'Semua peserta sesi pertama tidak diperbolehkan masuk ruang ujian CAT.',
      C: 'Sebagian peserta yang diperbolehkan masuk ruang ujian CAT datang terlambat.',
      D: 'Semua peserta yang datang tepat waktu berasal dari sesi pertama.',
      E: 'Tidak ada peserta sesi pertama yang mengikuti ujian CAT.'
    },
    answer: 'A',
    explanation:
      'Premis 1 universal negatif ("Tidak ada terlambat yang boleh masuk") + Premis 2 partikular positif ("Sebagian sesi 1 terlambat") menghasilkan kesimpulan partikular negatif: "Sebagian peserta sesi pertama tidak diperbolehkan masuk ruang ujian CAT".',
    tip: 'Premis Negatif + Partikular -> Kesimpulan WAJIB Partikular Negatif ("Sebagian ... tidak ...").'
  },

  // === TIU VERBAL: PENALARAN ANALITIS (55 - 58) ===
  {
    id: 55,
    section: 'TIU',
    subtopic: 'Verbal - Analitis',
    question:
      'Lima peserta mengikuti simulasi SKD: Andi, Budi, Citra, Dewi, dan Eko. Nilai Citra lebih tinggi daripada Andi, tetapi lebih rendah daripada Eko. Nilai Budi lebih rendah daripada Dewi, tetapi lebih tinggi daripada Eko. Siapakah yang memperoleh peringkat ketiga tertinggi?',
    options: {
      A: 'Andi',
      B: 'Budi',
      C: 'Eko',
      D: 'Citra',
      E: 'Dewi'
    },
    answer: 'C',
    explanation:
      'Susun pertidaksamaan: (1) Eko > Citra > Andi. (2) Dewi > Budi > Eko. Gabungkan keduanya: Dewi (1) > Budi (2) > Eko (3) > Citra (4) > Andi (5). Peringkat ketiga tertinggi adalah Eko.',
    tip: 'Langsung tulis simbol > di kertas buram saat membaca soal agar tidak perlu membaca ulang.'
  },
  {
    id: 56,
    section: 'TIU',
    subtopic: 'Verbal - Analitis',
    question:
      'Enam pegawai (P, Q, R, S, T, dan U) duduk berjajar pada kursi bernomor 1 (paling kiri) hingga 6 (paling kanan). P duduk di kursi 1 dan U di kursi 6. R duduk tepat di sebelah kanan P. T duduk tepat di antara Q dan S dengan posisi Q di sebelah kiri T. Siapakah yang duduk di kursi nomor 4?',
    options: {
      A: 'Q',
      B: 'R',
      C: 'S',
      D: 'T',
      E: 'U'
    },
    answer: 'D',
    explanation:
      'Kursi 1 = P, Kursi 6 = U. R tepat di kanan P maka Kursi 2 = R. Tersisa kursi 3, 4, 5 untuk blok berurutan Q - T - S. Jadi Kursi 3 = Q, Kursi 4 = T, Kursi 5 = S.',
    tip: 'Kunci kursi pasti lebih dulu (1, 6, 2), lalu masukkan blok 3 orang (Q-T-S) ke slot tersisa.'
  },
  {
    id: 57,
    section: 'TIU',
    subtopic: 'Verbal - Analitis',
    question:
      'Lima bidang (Arsip, Data, Humas, Keuangan, dan Umum) dijadwalkan piket pelayanan masing-masing satu hari dari Senin hingga Jumat. Humas bertugas pada hari Rabu. Umum bertugas setelah Humas, tetapi bukan pada hari Kamis. Keuangan bertugas tepat sehari setelah Arsip. Bidang manakah yang bertugas pada hari Kamis?',
    options: {
      A: 'Arsip',
      B: 'Data',
      C: 'Keuangan',
      D: 'Umum',
      E: 'Humas'
    },
    answer: 'B',
    explanation:
      'Rabu = Humas. Umum setelah Rabu dan bukan Kamis berarti Jumat = Umum. Pasangan berurutan Arsip lalu Keuangan hanya bisa menempati Senin (Arsip) dan Selasa (Keuangan). Maka sisa hari Kamis pasti ditempati bidang Data.',
    tip: 'Cari syarat "berurutan" (Arsip-Keuangan) karena slot dua hari kosong bersebelahan biasanya langsung terkunci.'
  },
  {
    id: 58,
    section: 'TIU',
    subtopic: 'Verbal - Analitis',
    question:
      'Enam anggota rapat (A, B, C, D, E, dan F) duduk melingkar dengan jarak sama mengelilingi meja bundar. A duduk berhadapan langsung dengan D. Jika dilihat searah jarum jam, B duduk tepat satu posisi setelah A. C duduk berhadapan dengan B, sedangkan E duduk tepat di antara A dan C. Siapakah yang duduk berhadapan langsung dengan E?',
    options: {
      A: 'A',
      B: 'B',
      C: 'C',
      D: 'D',
      E: 'F'
    },
    answer: 'E',
    explanation:
      'Beri nomor posisi 1 sampai 6 searah jarum jam: A = 1, maka D = 4 (berhadapan). B satu langkah searah jarum jam dari A maka B = 2, sehingga C = 5 (berhadapan B). E di antara A (1) dan C (5) berarti E = 6. Sisa posisi 3 adalah F. Posisi yang berhadapan dengan E (6) adalah posisi 3, yaitu F.',
    tip: 'Pada meja bundar 6 orang, pasangan berhadapan selalu berselisih 3 nomor: (1-4), (2-5), (3-6).'
  },

  // === TIU NUMERIK: BERHITUNG CEPAT (59 - 61) ===
  {
    id: 59,
    section: 'TIU',
    subtopic: 'Numerik - Berhitung',
    question: 'Hasil dari (78² − 22²) / 56 + 15% × 200 adalah...',
    options: {
      A: '110',
      B: '115',
      C: '125',
      D: '130',
      E: '145'
    },
    answer: 'D',
    explanation:
      'Gunakan identitas aljabar a² − b² = (a + b)(a − b). Maka 78² − 22² = (78 + 22)(78 − 22) = 100 × 56. Dibagi 56 hasilnya 100. Selanjutnya 15% × 200 = 30. Jadi total = 100 + 30 = 130.',
    tip: 'Trik Al Faiz: Jangan pernah menguadratkan angka besar! Langsung pakai rumus a² − b² = (a+b)(a−b).'
  },
  {
    id: 60,
    section: 'TIU',
    subtopic: 'Numerik - Berhitung',
    question: 'Nilai dari 37,5% × 64 + (5/6) × 42 − 12,5% × 48 adalah...',
    options: {
      A: '53',
      B: '51',
      C: '49',
      D: '47',
      E: '45'
    },
    answer: 'A',
    explanation:
      'Ubah persen istimewa ke pecahan: 37,5% = 3/8 dan 12,5% = 1/8. Hitung per suku: (3/8 × 64) = 24; (5/6 × 42) = 35; (1/8 × 48) = 6. Maka 24 + 35 − 6 = 53.',
    tip: 'Hafalkan pecahan istimewa wajib TIU: 12,5% = 1/8; 25% = 1/4; 37,5% = 3/8; 62,5% = 5/8; 87,5% = 7/8.'
  },
  {
    id: 61,
    section: 'TIU',
    subtopic: 'Numerik - Berhitung',
    question: 'Jika x = 3/4 dan y = 0,25, maka nilai dari 4x² + 8xy + 4y² adalah...',
    options: {
      A: '1',
      B: '2',
      C: '4',
      D: '8',
      E: '16'
    },
    answer: 'C',
    explanation:
      'Faktorkan bentuk aljabar: 4x² + 8xy + 4y² = 4(x² + 2xy + y²) = 4(x + y)². Karena x = 0,75 dan y = 0,25, maka x + y = 1. Sehingga 4(1)² = 4.',
    tip: 'Lihat koefisien 1 : 2 : 1 (atau 4 : 8 : 4) — itu sinyal kuat kuadrat sempurna (x + y)²!'
  },

  // === TIU NUMERIK: DERET ANGKA (62 - 65) ===
  {
    id: 62,
    section: 'TIU',
    subtopic: 'Numerik - Deret',
    question: 'Angka yang tepat untuk melanjutkan deret 4, 7, 13, 22, 34, ... adalah...',
    options: {
      A: '46',
      B: '49',
      C: '50',
      D: '52',
      E: '55'
    },
    answer: 'B',
    explanation:
      'Selisih antarsuku membentuk barisan aritmetika: 7−4 = +3, 13−7 = +6, 22−13 = +9, 34−22 = +12. Selisih berikutnya adalah +15, sehingga 34 + 15 = 49.',
    tip: 'Jika angka naik stabil tapi tidak terlalu tajam, cek selisih tingkat 1 lalu tingkat 2.'
  },
  {
    id: 63,
    section: 'TIU',
    subtopic: 'Numerik - Deret',
    question: 'Dua angka berikutnya dari deret 5, 40, 10, 34, 15, 28, 20, ..., ... adalah...',
    options: {
      A: '24 dan 25',
      B: '25 dan 22',
      C: '22 dan 24',
      D: '20 dan 25',
      E: '22 dan 25'
    },
    answer: 'E',
    explanation:
      'Deret terdiri dari dua larik lompat satu suku. Larik ganjil: 5, 10, 15, 20, 25 (pola +5). Larik genap: 40, 34, 28, 22 (pola −6). Suku ke-8 adalah 22 dan suku ke-9 adalah 25.',
    tip: 'Deret naik-turun drastis (kecil-besar-kecil-besar) hampir pasti menggunakan pola lompat 1 (dua larik).'
  },
  {
    id: 64,
    section: 'TIU',
    subtopic: 'Numerik - Deret',
    question: 'Bilangan yang tepat melengkapi deret 3, 6, 4, 8, 6, 12, 10, ... adalah...',
    options: {
      A: '20',
      B: '18',
      C: '16',
      D: '14',
      E: '8'
    },
    answer: 'A',
    explanation:
      'Pola operasi bergantian ×2 lalu −2: 3 × 2 = 6; 6 − 2 = 4; 4 × 2 = 8; 8 − 2 = 6; 6 × 2 = 12; 12 − 2 = 10; selanjutnya 10 × 2 = 20.',
    tip: 'Cek hubungan pasangan bersebelahan: 3→6, 4→8, 6→12, maka 10→20!'
  },
  {
    id: 65,
    section: 'TIU',
    subtopic: 'Numerik - Deret',
    question: 'Suku selanjutnya dari deret 2, 5, 7, 12, 19, 31, ... adalah...',
    options: {
      A: '43',
      B: '45',
      C: '48',
      D: '50',
      E: '52'
    },
    answer: 'D',
    explanation:
      'Deret menggunakan pola Fibonacci (setiap suku adalah jumlah dua suku sebelumnya): 2+5=7, 5+7=12, 7+12=19, 12+19=31, maka 19+31 = 50.',
    tip: 'Jika dua angka awal dijumlahkan langsung menghasilkan angka ketiga (2+5=7), segera uji pola Fibonacci.'
  },

  // === TIU NUMERIK: PERBANDINGAN KUANTITATIF (66 - 68) ===
  {
    id: 66,
    section: 'TIU',
    subtopic: 'Numerik - Perbandingan',
    question:
      'Diketahui P = 25% dari 320 dan Q = (2/5) dari 225. Hubungan kuantitatif yang benar antara P dan Q adalah...',
    options: {
      A: 'P > Q',
      B: 'P < Q',
      C: 'P = Q',
      D: '2P = Q',
      E: 'Hubungan P dan Q tidak dapat ditentukan'
    },
    answer: 'B',
    explanation:
      'Hitung masing-masing: P = (1/4) × 320 = 80. Q = (2/5) × 225 = 2 × 45 = 90. Karena 80 < 90, maka P < Q.',
    tip: 'Sederhanakan dulu sebelum mengalikan: 225 ÷ 5 = 45, lalu × 2 = 90.'
  },
  {
    id: 67,
    section: 'TIU',
    subtopic: 'Numerik - Perbandingan',
    question:
      'Sebuah proyek penataan arsip dapat diselesaikan oleh 12 pekerja dalam 20 hari. Jika proyek ingin dipercepat agar selesai dalam 15 hari, dan X adalah banyak TAMBAHAN pekerja yang dibutuhkan sementara Y = 5, maka hubungan X dan Y adalah...',
    options: {
      A: 'X > Y',
      B: 'X < Y',
      C: 'X = Y',
      D: 'X = 2Y',
      E: 'Hubungan X dan Y tidak dapat ditentukan'
    },
    answer: 'B',
    explanation:
      'Perbandingan berbalik nilai (waktu lebih cepat butuh pekerja lebih banyak): Pekerja total = (12 × 20) / 15 = 240 / 15 = 16 pekerja. Tambahan pekerja X = 16 − 12 = 4 orang. Karena X = 4 dan Y = 5, maka X < Y.',
    tip: 'Waspada jebakan legendaris TIU! Cek apakah soal menanyakan "total pekerja" (16) atau "tambahan pekerja" (4).'
  },
  {
    id: 68,
    section: 'TIU',
    subtopic: 'Numerik - Perbandingan',
    question:
      'Kendaraan dinas membutuhkan 15 liter bahan bakar untuk menempuh jarak 180 km. Jika A adalah bahan bakar (liter) yang dibutuhkan untuk menempuh jarak 300 km dengan kondisi sama dan B = 25, maka...',
    options: {
      A: 'A > B',
      B: 'A < B',
      C: 'A = B',
      D: 'A = B + 5',
      E: 'Hubungan A dan B tidak dapat ditentukan'
    },
    answer: 'C',
    explanation:
      'Perbandingan senilai: 1 liter menempuh 180 / 15 = 12 km. Untuk jarak 300 km diperlukan A = 300 / 12 = 25 liter. Maka A = B.',
    tip: 'Cari rasio satuan dulu (12 km/liter) agar hitung 300 ÷ 12 selesai dalam 3 detik.'
  },

  // === TIU NUMERIK: SOAL CERITA (69 - 71) ===
  {
    id: 69,
    section: 'TIU',
    subtopic: 'Numerik - Soal Cerita',
    question:
      'Jarak Kota A ke Kota B adalah 260 km. Mobil pertama berangkat dari Kota A pukul 07.00 dengan kecepatan rata-rata 60 km/jam. Pada waktu yang sama, mobil kedua berangkat dari Kota B menuju Kota A lewat rute yang sama dengan kecepatan 70 km/jam. Pada pukul berapakah kedua mobil berpapasan?',
    options: {
      A: '08.30',
      B: '08.45',
      C: '09.00',
      D: '09.15',
      E: '09.30'
    },
    answer: 'C',
    explanation:
      'Rumus berpapasan waktu berangkat sama: t = Jarak / (v₁ + v₂) = 260 / (60 + 70) = 260 / 130 = 2 jam. Jadi keduanya berpapasan pada 07.00 + 2 jam = 09.00.',
    tip: 'Rumus kilat Al Faiz: Berpapasan = kecepatan DIJUMLAH; menyusul = kecepatan DIKURANG.'
  },
  {
    id: 70,
    section: 'TIU',
    subtopic: 'Numerik - Soal Cerita',
    question:
      'Sebuah perangkat laptop kantor seharga Rp8.000.000 mendapatkan diskon 20%, lalu diberikan tambahan diskon 10% dari harga setelah diskon pertama. Berapa harga akhir yang harus dibayar?',
    options: {
      A: 'Rp5.400.000',
      B: 'Rp5.600.000',
      C: 'Rp5.680.000',
      D: 'Rp5.760.000',
      E: 'Rp5.840.000'
    },
    answer: 'D',
    explanation:
      'Diskon bertingkat tidak dijumlah langsung menjadi 30%. Setelah diskon 20%: 80% × Rp8.000.000 = Rp6.400.000. Setelah tambahan diskon 10%: 90% × Rp6.400.000 = Rp5.760.000.',
    tip: 'Trik cepat diskon ganda 20% + 10%: kalikan persentase bayar = 0,8 × 0,9 = 0,72 → 72% × 8 jt = 5,76 jt.'
  },
  {
    id: 71,
    section: 'TIU',
    subtopic: 'Numerik - Soal Cerita',
    question:
      'Nilai rata-rata tryout TIU dari 18 peserta laki-laki adalah 95, sedangkan nilai rata-rata dari 12 peserta perempuan adalah 110. Berapakah nilai rata-rata gabungan seluruh peserta tersebut?',
    options: {
      A: '99',
      B: '100',
      C: '102,5',
      D: '103',
      E: '101'
    },
    answer: 'E',
    explanation:
      'Sederhanakan perbandingan jumlah peserta 18 : 12 = 3 : 2. Rata-rata gabungan = (3 × 95 + 2 × 110) / (3 + 2) = (285 + 220) / 5 = 505 / 5 = 101.',
    tip: 'Trik Al Faiz Rata-rata Gabungan: Kecilkan jumlah anggota menjadi rasio terkecil (18:12 → 3:2) agar angkanya ringan!'
  },

  // === TIU FIGURAL: ANALOGI GAMBAR (72 - 74) ===
  {
    id: 72,
    section: 'TIU',
    subtopic: 'Figural - Analogi',
    question:
      'Perhatikan pasangan gambar pada baris atas. Gambar manakah (A–E) yang tepat untuk menggantikan tanda tanya (?) berdasarkan pola perubahan yang sama?',
    svg: `<svg viewBox="0 0 640 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soal Figural Analogi 72">
      <rect x="10" y="8" width="620" height="92" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <polygon points="80,26 52,78 108,78" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/>
      <text x="148" y="61" font-size="26" font-weight="700" fill="#334155">→</text>
      <rect x="195" y="29" width="50" height="50" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
      <line x1="305" y1="22" x2="305" y2="86" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>
      <rect x="355" y="29" width="50" height="50" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/>
      <text x="442" y="61" font-size="26" font-weight="700" fill="#334155">→</text>
      <rect x="495" y="24" width="60" height="60" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="525" y="64" text-anchor="middle" font-size="30" font-weight="700" fill="#2563eb">?</text>

      <!-- Pilihan A-E -->
      <g transform="translate(14,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A</text>
        <polygon points="56,34 82,53 72,84 40,84 30,53" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.2"/>
      </g>
      <g transform="translate(138,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">B</text>
        <polygon points="56,34 82,53 72,84 40,84 30,53" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
      </g>
      <g transform="translate(262,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">C</text>
        <polygon points="56,34 80,48 80,74 56,88 32,74 32,48" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
      </g>
      <g transform="translate(386,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">D</text>
        <polygon points="56,36 30,84 82,84" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
      </g>
      <g transform="translate(510,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">E</text>
        <circle cx="56" cy="61" r="26" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
      </g>
    </svg>`,
    options: {
      A: 'Gambar A (Segilima gelap)',
      B: 'Gambar B (Segilima putih)',
      C: 'Gambar C (Segienam putih)',
      D: 'Gambar D (Segitiga putih)',
      E: 'Gambar E (Lingkaran putih)'
    },
    answer: 'B',
    explanation:
      'Pola pasangan pertama: Segitiga gelap (3 sisi) berubah menjadi Persegi putih (4 sisi) — artinya jumlah sisi bertambah 1 (+1) dan warna isi dibalik (gelap menjadi putih). Maka Persegi gelap (4 sisi) berubah menjadi Segilima putih (5 sisi), yaitu Gambar B.',
    tip: 'Pecah perubahan figural jadi dua cek terpisah: (1) Bentuk/jumlah sisi, (2) Warna/arsiran.'
  },
  {
    id: 73,
    section: 'TIU',
    subtopic: 'Figural - Analogi',
    question:
      'Tentukan gambar yang melengkapi pasangan analogi berikut (perhatikan arah panah dan banyak titik hitam):',
    svg: `<svg viewBox="0 0 640 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soal Figural Analogi 73">
      <rect x="10" y="8" width="620" height="92" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <!-- Up arrow + 1 dot -->
      <g transform="translate(80,54)">
        <line x1="0" y1="22" x2="0" y2="-18" stroke="#0f172a" stroke-width="3.5"/>
        <polygon points="0,-28 -10,-12 10,-12" fill="#0f172a"/>
        <circle cx="0" cy="30" r="4.5" fill="#1e3a8a"/>
      </g>
      <text x="148" y="61" font-size="26" font-weight="700" fill="#334155">→</text>
      <!-- Right arrow + 2 dots -->
      <g transform="translate(225,54)">
        <line x1="-20" y1="0" x2="18" y2="0" stroke="#0f172a" stroke-width="3.5"/>
        <polygon points="28,0 12,-10 12,10" fill="#0f172a"/>
        <circle cx="-26" cy="-7" r="4.5" fill="#1e3a8a"/>
        <circle cx="-26" cy="7" r="4.5" fill="#1e3a8a"/>
      </g>
      <line x1="305" y1="22" x2="305" y2="86" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>
      <!-- Right arrow + 2 dots -->
      <g transform="translate(382,54)">
        <line x1="-20" y1="0" x2="18" y2="0" stroke="#0f172a" stroke-width="3.5"/>
        <polygon points="28,0 12,-10 12,10" fill="#0f172a"/>
        <circle cx="-26" cy="-7" r="4.5" fill="#1e3a8a"/>
        <circle cx="-26" cy="7" r="4.5" fill="#1e3a8a"/>
      </g>
      <text x="444" y="61" font-size="26" font-weight="700" fill="#334155">→</text>
      <rect x="495" y="24" width="60" height="60" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="525" y="64" text-anchor="middle" font-size="30" font-weight="700" fill="#2563eb">?</text>

      <!-- A: Down + 2 dots -->
      <g transform="translate(14,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A</text>
        <g transform="translate(56,66)">
          <line x1="0" y1="-16" x2="0" y2="18" stroke="#0f172a" stroke-width="3"/>
          <polygon points="0,28 -9,12 9,12" fill="#0f172a"/>
          <circle cx="-7" cy="-24" r="4" fill="#1e3a8a"/>
          <circle cx="7" cy="-24" r="4" fill="#1e3a8a"/>
        </g>
      </g>
      <!-- B: Left + 3 dots -->
      <g transform="translate(138,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">B</text>
        <g transform="translate(56,64)">
          <line x1="16" y1="0" x2="-18" y2="0" stroke="#0f172a" stroke-width="3"/>
          <polygon points="-28,0 -12,-9 -12,9" fill="#0f172a"/>
          <circle cx="24" cy="-12" r="4" fill="#1e3a8a"/>
          <circle cx="24" cy="0" r="4" fill="#1e3a8a"/>
          <circle cx="24" cy="12" r="4" fill="#1e3a8a"/>
        </g>
      </g>
      <!-- C: Up + 3 dots -->
      <g transform="translate(262,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">C</text>
        <g transform="translate(56,64)">
          <line x1="0" y1="14" x2="0" y2="-18" stroke="#0f172a" stroke-width="3"/>
          <polygon points="0,-28 -9,-12 9,-12" fill="#0f172a"/>
          <circle cx="-12" cy="24" r="4" fill="#1e3a8a"/>
          <circle cx="0" cy="24" r="4" fill="#1e3a8a"/>
          <circle cx="12" cy="24" r="4" fill="#1e3a8a"/>
        </g>
      </g>
      <!-- D: Down + 3 dots (ANSWER) -->
      <g transform="translate(386,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">D</text>
        <g transform="translate(56,66)">
          <line x1="0" y1="-14" x2="0" y2="18" stroke="#0f172a" stroke-width="3"/>
          <polygon points="0,28 -9,12 9,12" fill="#0f172a"/>
          <circle cx="-12" cy="-24" r="4" fill="#1e3a8a"/>
          <circle cx="0" cy="-24" r="4" fill="#1e3a8a"/>
          <circle cx="12" cy="-24" r="4" fill="#1e3a8a"/>
        </g>
      </g>
      <!-- E: Right + 3 dots -->
      <g transform="translate(510,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">E</text>
        <g transform="translate(56,64)">
          <line x1="-14" y1="0" x2="18" y2="0" stroke="#0f172a" stroke-width="3"/>
          <polygon points="28,0 12,-9 12,9" fill="#0f172a"/>
          <circle cx="-24" cy="-12" r="4" fill="#1e3a8a"/>
          <circle cx="-24" cy="0" r="4" fill="#1e3a8a"/>
          <circle cx="-24" cy="12" r="4" fill="#1e3a8a"/>
        </g>
      </g>
    </svg>`,
    options: {
      A: 'Gambar A (Panah bawah, 2 titik)',
      B: 'Gambar B (Panah kiri, 3 titik)',
      C: 'Gambar C (Panah atas, 3 titik)',
      D: 'Gambar D (Panah bawah, 3 titik)',
      E: 'Gambar E (Panah kanan, 3 titik)'
    },
    answer: 'D',
    explanation:
      'Panah berputar 90° searah jarum jam (atas → kanan) dan titik di pangkal bertambah 1 (1 → 2). Maka panah ke kanan dengan 2 titik berubah menjadi panah ke bawah dengan 3 titik, yaitu Gambar D.',
    tip: 'Eliminasi cepat: cukup cek arah rotasi dulu (kanan + 90° CW = bawah), tersisa A dan D, lalu hitung titiknya!'
  },
  {
    id: 74,
    section: 'TIU',
    subtopic: 'Figural - Analogi',
    question:
      'Perhatikan relasi bentuk luar dan bentuk dalam pada pasangan pertama, lalu tentukan gambar yang tepat untuk menggantikan tanda tanya (?):',
    svg: `<svg viewBox="0 0 640 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soal Figural Analogi 74">
      <rect x="10" y="8" width="620" height="92" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <!-- Pair 1: Big Square + Small Circle -> Big Circle + Small Square -->
      <rect x="52" y="25" width="56" height="56" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="80" cy="53" r="13" fill="#2563eb"/>
      <text x="148" y="61" font-size="26" font-weight="700" fill="#334155">→</text>
      <circle cx="222" cy="53" r="29" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
      <rect x="210" y="41" width="24" height="24" fill="#2563eb"/>
      <line x1="305" y1="22" x2="305" y2="86" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>
      <!-- Pair 2: Big Triangle + Small Square -> ? -->
      <polygon points="382,22 348,82 416,82" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
      <rect x="371" y="54" width="22" height="22" fill="#2563eb"/>
      <text x="444" y="61" font-size="26" font-weight="700" fill="#334155">→</text>
      <rect x="495" y="24" width="60" height="60" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="525" y="64" text-anchor="middle" font-size="30" font-weight="700" fill="#2563eb">?</text>

      <!-- A: Big Square + Small Triangle (ANSWER) -->
      <g transform="translate(14,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A</text>
        <rect x="29" y="34" width="54" height="54" fill="#fff" stroke="#0f172a" stroke-width="2.2"/>
        <polygon points="56,47 42,74 70,74" fill="#2563eb"/>
      </g>
      <!-- B: Big Triangle + Small Circle -->
      <g transform="translate(138,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">B</text>
        <polygon points="56,33 25,88 87,88" fill="#fff" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="56" cy="69" r="11" fill="#2563eb"/>
      </g>
      <!-- C: Big Square + Small Circle -->
      <g transform="translate(262,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">C</text>
        <rect x="29" y="34" width="54" height="54" fill="#fff" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="56" cy="61" r="12" fill="#2563eb"/>
      </g>
      <!-- D: Big Circle + Small Triangle -->
      <g transform="translate(386,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">D</text>
        <circle cx="56" cy="61" r="28" fill="#fff" stroke="#0f172a" stroke-width="2.2"/>
        <polygon points="56,47 42,73 70,73" fill="#2563eb"/>
      </g>
      <!-- E: Big Triangle + Small Triangle -->
      <g transform="translate(510,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">E</text>
        <polygon points="56,33 25,88 87,88" fill="#fff" stroke="#0f172a" stroke-width="2.2"/>
        <polygon points="56,57 44,79 68,79" fill="#2563eb"/>
      </g>
    </svg>`,
    options: {
      A: 'Gambar A (Persegi besar berisi segitiga kecil)',
      B: 'Gambar B (Segitiga besar berisi lingkaran kecil)',
      C: 'Gambar C (Persegi besar berisi lingkaran kecil)',
      D: 'Gambar D (Lingkaran besar berisi segitiga kecil)',
      E: 'Gambar E (Segitiga besar berisi segitiga kecil)'
    },
    answer: 'A',
    explanation:
      'Bentuk luar dan bentuk dalam saling bertukar peran serta ukuran (Persegi luar + Lingkaran dalam → Lingkaran luar + Persegi dalam). Maka Segitiga luar + Persegi dalam berubah menjadi Persegi luar + Segitiga dalam (Gambar A).',
    tip: 'Pola "tukar luar-dalam" adalah salah satu pola analogi figural paling sering muncul di CAT BKN.'
  },

  // === TIU FIGURAL: KETIDAKSAMAAN GAMBAR (75 - 77) ===
  {
    id: 75,
    section: 'TIU',
    subtopic: 'Figural - Ketidaksamaan',
    question:
      'Dari lima gambar berikut, empat gambar mengikuti satu aturan hubungan yang sama antara bentuk bangun dan titik di dalamnya. Tentukan satu gambar yang BERBEDA!',
    svg: `<svg viewBox="0 0 640 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soal Figural Ketidaksamaan 75">
      <!-- A: Triangle (3) + 3 dots -->
      <g transform="translate(14,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A</text>
        <polygon points="56,31 22,94 90,94" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="56" cy="58" r="4" fill="#0f172a"/>
        <circle cx="46" cy="78" r="4" fill="#0f172a"/>
        <circle cx="66" cy="78" r="4" fill="#0f172a"/>
      </g>
      <!-- B: Square (4) + 4 dots -->
      <g transform="translate(138,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">B</text>
        <rect x="26" y="34" width="60" height="60" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="44" cy="52" r="4" fill="#0f172a"/>
        <circle cx="68" cy="52" r="4" fill="#0f172a"/>
        <circle cx="44" cy="76" r="4" fill="#0f172a"/>
        <circle cx="68" cy="76" r="4" fill="#0f172a"/>
      </g>
      <!-- C: Pentagon (5) + 4 dots (ODD ONE OUT!) -->
      <g transform="translate(262,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">C</text>
        <polygon points="56,30 88,53 76,92 36,92 24,53" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="46" cy="57" r="4" fill="#0f172a"/>
        <circle cx="66" cy="57" r="4" fill="#0f172a"/>
        <circle cx="46" cy="77" r="4" fill="#0f172a"/>
        <circle cx="66" cy="77" r="4" fill="#0f172a"/>
      </g>
      <!-- D: Hexagon (6) + 6 dots -->
      <g transform="translate(386,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">D</text>
        <polygon points="56,30 86,47 86,79 56,96 26,79 26,47" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="44" cy="54" r="3.8" fill="#0f172a"/>
        <circle cx="56" cy="54" r="3.8" fill="#0f172a"/>
        <circle cx="68" cy="54" r="3.8" fill="#0f172a"/>
        <circle cx="44" cy="72" r="3.8" fill="#0f172a"/>
        <circle cx="56" cy="72" r="3.8" fill="#0f172a"/>
        <circle cx="68" cy="72" r="3.8" fill="#0f172a"/>
      </g>
      <!-- E: Inverted Triangle (3) + 3 dots -->
      <g transform="translate(510,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">E</text>
        <polygon points="22,36 90,36 56,96" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="46" cy="50" r="4" fill="#0f172a"/>
        <circle cx="66" cy="50" r="4" fill="#0f172a"/>
        <circle cx="56" cy="69" r="4" fill="#0f172a"/>
      </g>
    </svg>`,
    options: {
      A: 'Gambar A',
      B: 'Gambar B',
      C: 'Gambar C',
      D: 'Gambar D',
      E: 'Gambar E'
    },
    answer: 'C',
    explanation:
      'Pada gambar A (3 sisi, 3 titik), B (4 sisi, 4 titik), D (6 sisi, 6 titik), dan E (3 sisi, 3 titik), jumlah titik selalu sama dengan jumlah sisi bangun. Hanya Gambar C (segilima, 5 sisi) yang berisi 4 titik.',
    tip: 'Pada soal ketidaksamaan poligon + titik, selalu bandingkan: jumlah sisi vs jumlah titik!'
  },
  {
    id: 76,
    section: 'TIU',
    subtopic: 'Figural - Ketidaksamaan',
    question:
      'Empat dari lima gambar berikut merupakan bangun identik yang hanya mengalami rotasi (perputaran) pada bidang datar. Tentukan satu gambar yang BERBEDA (hasil pencerminan):',
    svg: `<svg viewBox="0 0 640 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soal Figural Ketidaksamaan 76">
      <!-- A: 0 deg -->
      <g transform="translate(14,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A</text>
        <g transform="translate(56,66) rotate(0)">
          <path d="M -14 -22 L -14 18 L 16 18" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="16" cy="18" r="6" fill="#2563eb"/>
          <rect x="-20" y="-27" width="12" height="10" fill="#0f172a"/>
        </g>
      </g>
      <!-- B: 90 deg CW -->
      <g transform="translate(138,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">B</text>
        <g transform="translate(56,66) rotate(90)">
          <path d="M -14 -22 L -14 18 L 16 18" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="16" cy="18" r="6" fill="#2563eb"/>
          <rect x="-20" y="-27" width="12" height="10" fill="#0f172a"/>
        </g>
      </g>
      <!-- C: 180 deg -->
      <g transform="translate(262,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">C</text>
        <g transform="translate(56,66) rotate(180)">
          <path d="M -14 -22 L -14 18 L 16 18" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="16" cy="18" r="6" fill="#2563eb"/>
          <rect x="-20" y="-27" width="12" height="10" fill="#0f172a"/>
        </g>
      </g>
      <!-- D: 270 deg -->
      <g transform="translate(386,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">D</text>
        <g transform="translate(56,66) rotate(270)">
          <path d="M -14 -22 L -14 18 L 16 18" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="16" cy="18" r="6" fill="#2563eb"/>
          <rect x="-20" y="-27" width="12" height="10" fill="#0f172a"/>
        </g>
      </g>
      <!-- E: Mirrored (ANSWER) -->
      <g transform="translate(510,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">E</text>
        <g transform="translate(56,66) scale(-1,1)">
          <path d="M -14 -22 L -14 18 L 16 18" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="16" cy="18" r="6" fill="#2563eb"/>
          <rect x="-20" y="-27" width="12" height="10" fill="#0f172a"/>
        </g>
      </g>
    </svg>`,
    options: {
      A: 'Gambar A',
      B: 'Gambar B',
      C: 'Gambar C',
      D: 'Gambar D',
      E: 'Gambar E'
    },
    answer: 'E',
    explanation:
      'Jika Anda berjalan dari ujung kotak hitam menuju sudut siku-siku lalu belok ke titik biru: pada A, B, C, dan D belokannya selalu ke KIRI (berlawanan arah jarum jam). Hanya pada Gambar E belokannya ke KANAN karena merupakan hasil pencerminan.',
    tip: 'Trik rotasi vs cermin ala Al Faiz: Jalan dari ujung pangkal ke ujung titik, cek belok kiri atau belok kanan!'
  },
  {
    id: 77,
    section: 'TIU',
    subtopic: 'Figural - Ketidaksamaan',
    question:
      'Temukan satu gambar yang tidak memiliki kesamaan proporsi arsiran dengan keempat gambar lainnya:',
    svg: `<svg viewBox="0 0 640 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soal Figural Ketidaksamaan 77">
      <!-- A: 2/4 diagonal -->
      <g transform="translate(14,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A</text>
        <rect x="26" y="34" width="30" height="30" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
        <rect x="56" y="34" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="26" y="64" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="56" y="64" width="30" height="30" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
      </g>
      <!-- B: 2/4 left -->
      <g transform="translate(138,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">B</text>
        <rect x="26" y="34" width="30" height="30" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
        <rect x="56" y="34" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="26" y="64" width="30" height="30" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
        <rect x="56" y="64" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
      </g>
      <!-- C: 2/4 top -->
      <g transform="translate(262,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">C</text>
        <rect x="26" y="34" width="30" height="30" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
        <rect x="56" y="34" width="30" height="30" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
        <rect x="26" y="64" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="56" y="64" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
      </g>
      <!-- D: 3/4 shaded (ANSWER) -->
      <g transform="translate(386,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">D</text>
        <rect x="26" y="34" width="30" height="30" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
        <rect x="56" y="34" width="30" height="30" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
        <rect x="26" y="64" width="30" height="30" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
        <rect x="56" y="64" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
      </g>
      <!-- E: 2/4 right -->
      <g transform="translate(510,10)">
        <rect x="0" y="0" width="112" height="112" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">E</text>
        <rect x="26" y="34" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="56" y="34" width="30" height="30" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
        <rect x="26" y="64" width="30" height="30" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <rect x="56" y="64" width="30" height="30" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
      </g>
    </svg>`,
    options: {
      A: 'Gambar A',
      B: 'Gambar B',
      C: 'Gambar C',
      D: 'Gambar D',
      E: 'Gambar E'
    },
    answer: 'D',
    explanation:
      'Gambar A, B, C, dan E masing-masing memiliki tepat 2 kotak terarsir dari 4 kotak (proporsi 50%). Hanya Gambar D yang memiliki 3 kotak terarsir (75%).',
    tip: 'Hitung cepat elemen terarsir sebelum mencari pola rotasi yang rumit.'
  },

  // === TIU FIGURAL: SERIAL GAMBAR (78 - 80) ===
  {
    id: 78,
    section: 'TIU',
    subtopic: 'Figural - Serial',
    question:
      'Perhatikan perpindahan lingkaran hitam dan tanda plus (+) pada tiga kotak pertama. Tentukan gambar kotak keempat (?):',
    svg: `<svg viewBox="0 0 640 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soal Figural Serial 78">
      <rect x="10" y="8" width="620" height="94" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <!-- Step 1: Circle TL, Plus BL -->
      <g transform="translate(55,21)">
        <rect x="0" y="0" width="66" height="66" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <line x1="33" y1="0" x2="33" y2="66" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="0" y1="33" x2="66" y2="33" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="16.5" cy="16.5" r="9" fill="#0f172a"/>
        <text x="16.5" y="57" text-anchor="middle" font-size="22" font-weight="700" fill="#2563eb">+</text>
      </g>
      <text x="150" y="61" font-size="22" font-weight="700" fill="#64748b">→</text>
      <!-- Step 2: Circle TR, Plus BR -->
      <g transform="translate(195,21)">
        <rect x="0" y="0" width="66" height="66" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <line x1="33" y1="0" x2="33" y2="66" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="0" y1="33" x2="66" y2="33" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="49.5" cy="16.5" r="9" fill="#0f172a"/>
        <text x="49.5" y="57" text-anchor="middle" font-size="22" font-weight="700" fill="#2563eb">+</text>
      </g>
      <text x="290" y="61" font-size="22" font-weight="700" fill="#64748b">→</text>
      <!-- Step 3: Circle BR, Plus TR -->
      <g transform="translate(335,21)">
        <rect x="0" y="0" width="66" height="66" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <line x1="33" y1="0" x2="33" y2="66" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="0" y1="33" x2="66" y2="33" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="49.5" cy="49.5" r="9" fill="#0f172a"/>
        <text x="49.5" y="24" text-anchor="middle" font-size="22" font-weight="700" fill="#2563eb">+</text>
      </g>
      <text x="430" y="61" font-size="22" font-weight="700" fill="#64748b">→</text>
      <rect x="475" y="21" width="66" height="66" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="508" y="64" text-anchor="middle" font-size="30" font-weight="700" fill="#2563eb">?</text>

      <!-- A: Circle BL, Plus TL (ANSWER) -->
      <g transform="translate(14,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A</text>
        <g transform="translate(26,30)">
          <rect x="0" y="0" width="60" height="60" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <line x1="30" y1="0" x2="30" y2="60" stroke="#94a3b8" stroke-width="1.2"/>
          <line x1="0" y1="30" x2="60" y2="30" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="15" cy="45" r="8" fill="#0f172a"/>
          <text x="15" y="22" text-anchor="middle" font-size="20" font-weight="700" fill="#2563eb">+</text>
        </g>
      </g>
      <!-- B: Circle TL, Plus BL -->
      <g transform="translate(138,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">B</text>
        <g transform="translate(26,30)">
          <rect x="0" y="0" width="60" height="60" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <line x1="30" y1="0" x2="30" y2="60" stroke="#94a3b8" stroke-width="1.2"/>
          <line x1="0" y1="30" x2="60" y2="30" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="15" cy="15" r="8" fill="#0f172a"/>
          <text x="15" y="52" text-anchor="middle" font-size="20" font-weight="700" fill="#2563eb">+</text>
        </g>
      </g>
      <!-- C: Circle BL, Plus BR -->
      <g transform="translate(262,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">C</text>
        <g transform="translate(26,30)">
          <rect x="0" y="0" width="60" height="60" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <line x1="30" y1="0" x2="30" y2="60" stroke="#94a3b8" stroke-width="1.2"/>
          <line x1="0" y1="30" x2="60" y2="30" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="15" cy="45" r="8" fill="#0f172a"/>
          <text x="45" y="52" text-anchor="middle" font-size="20" font-weight="700" fill="#2563eb">+</text>
        </g>
      </g>
      <!-- D: Circle TR, Plus TL -->
      <g transform="translate(386,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">D</text>
        <g transform="translate(26,30)">
          <rect x="0" y="0" width="60" height="60" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <line x1="30" y1="0" x2="30" y2="60" stroke="#94a3b8" stroke-width="1.2"/>
          <line x1="0" y1="30" x2="60" y2="30" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="45" cy="15" r="8" fill="#0f172a"/>
          <text x="15" y="22" text-anchor="middle" font-size="20" font-weight="700" fill="#2563eb">+</text>
        </g>
      </g>
      <!-- E: Circle BR, Plus TL -->
      <g transform="translate(510,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">E</text>
        <g transform="translate(26,30)">
          <rect x="0" y="0" width="60" height="60" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <line x1="30" y1="0" x2="30" y2="60" stroke="#94a3b8" stroke-width="1.2"/>
          <line x1="0" y1="30" x2="60" y2="30" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="45" cy="45" r="8" fill="#0f172a"/>
          <text x="15" y="22" text-anchor="middle" font-size="20" font-weight="700" fill="#2563eb">+</text>
        </g>
      </g>
    </svg>`,
    options: {
      A: 'Gambar A (Lingkaran kiri-bawah, plus kiri-atas)',
      B: 'Gambar B (Lingkaran kiri-atas, plus kiri-bawah)',
      C: 'Gambar C (Lingkaran kiri-bawah, plus kanan-bawah)',
      D: 'Gambar D (Lingkaran kanan-atas, plus kiri-atas)',
      E: 'Gambar E (Lingkaran kanan-bawah, plus kiri-atas)'
    },
    answer: 'A',
    explanation:
      'Lacak tiap elemen terpisah: (1) Lingkaran hitam bergerak 1 kotak searah jarum jam: Kiri-Atas → Kanan-Atas → Kanan-Bawah → Kiri-Bawah. (2) Tanda (+) bergerak 1 kotak berlawanan arah jarum jam: Kiri-Bawah → Kanan-Bawah → Kanan-Atas → Kiri-Atas. Jadi kotak ke-4 adalah Gambar A.',
    tip: 'Pada serial 2 elemen, fokus lacak satu elemen dulu untuk langsung mencoret 3 opsi pengecoh!'
  },
  {
    id: 79,
    section: 'TIU',
    subtopic: 'Figural - Serial',
    question:
      'Perhatikan perputaran jarum dan penambahan lingkaran kecil di bawahnya. Gambar manakah yang melanjutkan seri ini?',
    svg: `<svg viewBox="0 0 640 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soal Figural Serial 79">
      <rect x="10" y="8" width="620" height="94" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <!-- 1: 12 o'clock + 1 dot -->
      <g transform="translate(86,47)">
        <circle cx="0" cy="0" r="24" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <line x1="0" y1="0" x2="0" y2="-18" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="3" fill="#0f172a"/>
        <circle cx="0" cy="36" r="4.5" fill="#2563eb"/>
      </g>
      <text x="150" y="57" font-size="22" font-weight="700" fill="#64748b">→</text>
      <!-- 2: 3 o'clock + 2 dots -->
      <g transform="translate(226,47)">
        <circle cx="0" cy="0" r="24" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <line x1="0" y1="0" x2="18" y2="0" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="3" fill="#0f172a"/>
        <circle cx="-7" cy="36" r="4.5" fill="#2563eb"/>
        <circle cx="7" cy="36" r="4.5" fill="#2563eb"/>
      </g>
      <text x="290" y="57" font-size="22" font-weight="700" fill="#64748b">→</text>
      <!-- 3: 6 o'clock + 3 dots -->
      <g transform="translate(366,47)">
        <circle cx="0" cy="0" r="24" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <line x1="0" y1="0" x2="0" y2="18" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="3" fill="#0f172a"/>
        <circle cx="-13" cy="36" r="4.5" fill="#2563eb"/>
        <circle cx="0" cy="36" r="4.5" fill="#2563eb"/>
        <circle cx="13" cy="36" r="4.5" fill="#2563eb"/>
      </g>
      <text x="430" y="57" font-size="22" font-weight="700" fill="#64748b">→</text>
      <rect x="478" y="21" width="66" height="66" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="511" y="64" text-anchor="middle" font-size="30" font-weight="700" fill="#2563eb">?</text>

      <!-- A: 9 o'clock + 3 dots -->
      <g transform="translate(14,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A</text>
        <g transform="translate(56,55)">
          <circle cx="0" cy="0" r="21" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <line x1="0" y1="0" x2="-15" y2="0" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
          <circle cx="-12" cy="34" r="4" fill="#2563eb"/>
          <circle cx="0" cy="34" r="4" fill="#2563eb"/>
          <circle cx="12" cy="34" r="4" fill="#2563eb"/>
        </g>
      </g>
      <!-- B: 12 o'clock + 4 dots -->
      <g transform="translate(138,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">B</text>
        <g transform="translate(56,55)">
          <circle cx="0" cy="0" r="21" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <line x1="0" y1="0" x2="0" y2="-15" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
          <circle cx="-18" cy="34" r="4" fill="#2563eb"/>
          <circle cx="-6" cy="34" r="4" fill="#2563eb"/>
          <circle cx="6" cy="34" r="4" fill="#2563eb"/>
          <circle cx="18" cy="34" r="4" fill="#2563eb"/>
        </g>
      </g>
      <!-- C: 9 o'clock + 4 dots (ANSWER) -->
      <g transform="translate(262,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">C</text>
        <g transform="translate(56,55)">
          <circle cx="0" cy="0" r="21" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <line x1="0" y1="0" x2="-15" y2="0" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
          <circle cx="-18" cy="34" r="4" fill="#2563eb"/>
          <circle cx="-6" cy="34" r="4" fill="#2563eb"/>
          <circle cx="6" cy="34" r="4" fill="#2563eb"/>
          <circle cx="18" cy="34" r="4" fill="#2563eb"/>
        </g>
      </g>
      <!-- D: 6 o'clock + 4 dots -->
      <g transform="translate(386,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">D</text>
        <g transform="translate(56,55)">
          <circle cx="0" cy="0" r="21" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <line x1="0" y1="0" x2="0" y2="15" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
          <circle cx="-18" cy="34" r="4" fill="#2563eb"/>
          <circle cx="-6" cy="34" r="4" fill="#2563eb"/>
          <circle cx="6" cy="34" r="4" fill="#2563eb"/>
          <circle cx="18" cy="34" r="4" fill="#2563eb"/>
        </g>
      </g>
      <!-- E: 3 o'clock + 4 dots -->
      <g transform="translate(510,116)">
        <rect x="0" y="0" width="112" height="108" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">E</text>
        <g transform="translate(56,55)">
          <circle cx="0" cy="0" r="21" fill="#fff" stroke="#0f172a" stroke-width="2"/>
          <line x1="0" y1="0" x2="15" y2="0" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
          <circle cx="-18" cy="34" r="4" fill="#2563eb"/>
          <circle cx="-6" cy="34" r="4" fill="#2563eb"/>
          <circle cx="6" cy="34" r="4" fill="#2563eb"/>
          <circle cx="18" cy="34" r="4" fill="#2563eb"/>
        </g>
      </g>
    </svg>`,
    options: {
      A: 'Gambar A (Arah pukul 9, 3 titik)',
      B: 'Gambar B (Arah pukul 12, 4 titik)',
      C: 'Gambar C (Arah pukul 9, 4 titik)',
      D: 'Gambar D (Arah pukul 6, 4 titik)',
      E: 'Gambar E (Arah pukul 3, 4 titik)'
    },
    answer: 'C',
    explanation:
      'Jarum berputar 90° searah jarum jam (12 → 3 → 6 → 9) dan jumlah titik biru bertambah 1 tiap langkah (1 → 2 → 3 → 4). Maka gambar berikutnya adalah jarum ke arah pukul 9 dengan 4 titik biru (Gambar C).',
    tip: 'Serial kombinasi rotasi + hitung jumlah sangat mudah diselesaikan dalam 10 detik: cek rotasi lalu cek jumlah.'
  },
  {
    id: 80,
    section: 'TIU',
    subtopic: 'Figural - Serial',
    question:
      'Amati pola berkurangnya barisan lingkaran hitam dan putih dari kiri ke kanan. Tentukan gambar keempat (?):',
    svg: `<svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Soal Figural Serial 80">
      <rect x="10" y="8" width="620" height="90" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <!-- 1: B W B W B -->
      <g transform="translate(28,53)">
        <circle cx="10" cy="0" r="9" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
        <circle cx="32" cy="0" r="9" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <circle cx="54" cy="0" r="9" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
        <circle cx="76" cy="0" r="9" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <circle cx="98" cy="0" r="9" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
      </g>
      <text x="150" y="61" font-size="22" font-weight="700" fill="#64748b">→</text>
      <!-- 2: W B W B -->
      <g transform="translate(188,53)">
        <circle cx="10" cy="0" r="9" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <circle cx="32" cy="0" r="9" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
        <circle cx="54" cy="0" r="9" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <circle cx="76" cy="0" r="9" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
      </g>
      <text x="292" y="61" font-size="22" font-weight="700" fill="#64748b">→</text>
      <!-- 3: B W B -->
      <g transform="translate(335,53)">
        <circle cx="10" cy="0" r="9" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
        <circle cx="32" cy="0" r="9" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <circle cx="54" cy="0" r="9" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
      </g>
      <text x="424" y="61" font-size="22" font-weight="700" fill="#64748b">→</text>
      <rect x="468" y="23" width="110" height="60" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="523" y="63" text-anchor="middle" font-size="30" font-weight="700" fill="#2563eb">?</text>

      <!-- A: B W -->
      <g transform="translate(14,114)">
        <rect x="0" y="0" width="112" height="104" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A</text>
        <circle cx="42" cy="62" r="10" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
        <circle cx="70" cy="62" r="10" fill="#fff" stroke="#0f172a" stroke-width="2"/>
      </g>
      <!-- B: W W -->
      <g transform="translate(138,114)">
        <rect x="0" y="0" width="112" height="104" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">B</text>
        <circle cx="42" cy="62" r="10" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <circle cx="70" cy="62" r="10" fill="#fff" stroke="#0f172a" stroke-width="2"/>
      </g>
      <!-- C: W B W -->
      <g transform="translate(262,114)">
        <rect x="0" y="0" width="112" height="104" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">C</text>
        <circle cx="30" cy="62" r="9.5" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <circle cx="56" cy="62" r="9.5" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
        <circle cx="82" cy="62" r="9.5" fill="#fff" stroke="#0f172a" stroke-width="2"/>
      </g>
      <!-- D: B B -->
      <g transform="translate(386,114)">
        <rect x="0" y="0" width="112" height="104" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">D</text>
        <circle cx="42" cy="62" r="10" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
        <circle cx="70" cy="62" r="10" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
      </g>
      <!-- E: W B (ANSWER) -->
      <g transform="translate(510,114)">
        <rect x="0" y="0" width="112" height="104" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="56" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">E</text>
        <circle cx="42" cy="62" r="10" fill="#fff" stroke="#0f172a" stroke-width="2"/>
        <circle cx="70" cy="62" r="10" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>
      </g>
    </svg>`,
    options: {
      A: 'Gambar A (Hitam - Putih)',
      B: 'Gambar B (Putih - Putih)',
      C: 'Gambar C (Putih - Hitam - Putih)',
      D: 'Gambar D (Hitam - Hitam)',
      E: 'Gambar E (Putih - Hitam)'
    },
    answer: 'E',
    explanation:
      'Setiap langkah menghapus tepat satu lingkaran paling kiri: [H-P-H-P-H] → [P-H-P-H] → [H-P-H] → [P-H]. Jadi tersisa 2 lingkaran dengan urutan Putih lalu Hitam (Gambar E).',
    tip: 'Perhatikan lingkaran paling KANAN selalu tetap Hitam; yang berkurang adalah elemen dari sisi kiri.'
  }
];
