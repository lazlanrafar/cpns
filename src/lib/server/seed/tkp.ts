import type { QuestionSeed } from '../../types';

export const TKP_QUESTIONS: QuestionSeed[] = [
  // === PELAYANAN PUBLIK (1 - 8) ===
  {
    id: 1,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Menjelang jam istirahat siang di loket kependudukan, masih ada tiga warga lansia dari desa terpencil yang menunggu giliran. Rekan sebelah meja mengajak Anda menutup loket tepat pukul 12.00 sesuai jadwal kantor. Apa yang akan Anda lakukan?',
    options: {
      A: 'Menutup loket tepat pukul 12.00 karena hak istirahat pegawai sudah diatur jelas dalam tata tertib kantor.',
      B: 'Meminta ketiga warga lansia itu menunggu hingga istirahat selesai, lalu memberi mereka nomor antrean prioritas agar langsung dilayani pertama.',
      C: 'Menyelesaikan pengurusan dokumen ketiga warga lansia itu dulu dengan ramah sebelum beristirahat.',
      D: 'Melayani satu warga saja yang paling depan agar waktu istirahat Anda tidak banyak terpotong.',
      E: 'Mengarahkan ketiganya pindah ke loket sebelah yang petugasnya belum istirahat.'
    },
    answer: 'C',
    scores: { A: 1, B: 4, C: 5, D: 2, E: 3 },
    explanation:
      'Melayani tiga warga lansia yang datang jauh dari desa sebelum beristirahat menunjukkan kepedulian pada kelompok rentan tanpa melanggar aturan. Opsi B cukup baik, tetapi membiarkan lansia menunggu lagi masih kalah solutif dibanding langsung menuntaskan antrean yang tinggal sedikit.',
    tip: 'Saat berhadapan dengan kelompok rentan seperti lansia, ibu hamil, atau penyandang disabilitas, utamakan menyelesaikan layanan langsung dibanding menunda.'
  },
  {
    id: 2,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang pemohon marah di depan loket karena berkasnya ditolak akibat kurang satu dokumen syarat. Ia menuduh petugas sengaja mempersulit urusan warga. Bagaimana sikap Anda?',
    options: {
      A: 'Mendengarkan keluhannya dengan tenang, meminta maaf, lalu menjelaskan syarat yang kurang agar bisa segera dilengkapi.',
      B: 'Menegaskan bahwa kesalahan ada pada dirinya sendiri karena tidak mau membaca papan syarat.',
      C: 'Memanggil petugas keamanan untuk menggiring pemohon keluar ruang tunggu.',
      D: 'Tetap memproses berkasnya walau persyaratannya belum lengkap agar keributan cepat reda.',
      E: 'Mempersilakannya duduk di ruang samping sampai emosinya mereda, baru memeriksa kembali berkasnya.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 2, D: 3, E: 4 },
    explanation:
      'Pemohon yang emosi perlu ditenangkan dulu, lalu diberi jalan keluar yang jelas tanpa melanggar syarat administrasi. Memproses berkas yang belum lengkap (D) justru menyalahi prosedur.',
    tip: 'Kalau pemohon marah, dengarkan dulu dengan tenang, jelaskan kekurangannya, dan jangan melanggar SOP hanya agar ribut cepat selesai.'
  },
  {
    id: 3,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Kantor Anda baru menerapkan mesin antrean layar sentuh. Seorang warga tunanetra datang dan kebingungan karena belum tahu cara mendaftar di sistem baru itu. Tindakan Anda?',
    options: {
      A: 'Menyarankannya pulang dulu dan kembali besok bersama keluarga yang bisa mengoperasikan layar sentuh.',
      B: 'Menjelaskan urutan tombol yang harus ditekan secara lisan dari balik meja informasi.',
      C: 'Meminta warga lain yang berdiri di dekat mesin antrean untuk membantu mendaftarkannya.',
      D: 'Langsung membantunya mendaftar di mesin antrean, lalu memandunya ke loket prioritas.',
      E: 'Mencatat keluhannya di buku saran supaya kantor memperbaiki fasilitas ramah disabilitas tahun depan.'
    },
    answer: 'D',
    scores: { A: 1, B: 3, C: 4, D: 5, E: 2 },
    explanation:
      'Petugas perlu mendampingi warga penyandang disabilitas secara langsung agar mereka mendapat layanan yang setara. Meminta bantuan pengunjung lain (C) masih baik niatnya, tetapi tetap tanggung jawab petugas di tempat.',
    tip: 'Untuk warga disabilitas, bantuan langsung dari petugas sendiri selalu mendapat poin tertinggi dibanding menyuruh orang lain atau sekadar memberi petunjuk lisan.'
  },
  {
    id: 4,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Di tengah antrean loket yang cukup padat, kerabat dekat Anda menelepon dan meminta berkas izin usahanya didahulukan tanpa perlu ikut antrean biasa. Langkah mana yang Anda pilih?',
    options: {
      A: 'Menyetujui permintaannya diam-diam supaya hubungan keluarga tetap akrab.',
      B: 'Memintanya datang sore menjelang loket tutup agar berkasnya bisa diproses cepat tanpa terlihat warga yang sedang mengantre.',
      C: 'Menitipkan berkas kerabat tersebut kepada rekan di loket sebelah supaya bukan Anda yang melanggar antrean.',
      D: 'Menolak permintaannya dengan nada keras dan langsung memutus hubungan komunikasi dengannya.',
      E: 'Menolak dengan sopan dan menjelaskan bahwa semua pemohon harus ikut antrean yang sama.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
    explanation:
      'Layanan publik wajib adil bagi siapa saja tanpa pilih kasih. Opsi E menolak permintaan khusus dengan tegas sekaligus tetap menjaga kesopanan, berbeda dengan opsi D yang emosional dan memutus silaturahmi.',
    tip: 'Bedakan poin 5 dan 4 pada soal nepotisme: tolak dengan sopan sambil menjelaskan aturan (5), bukan menolak dengan kasar atau memutus hubungan (4).'
  },
  {
    id: 5,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Warga sering mengeluhkan verifikasi berkas di unit Anda yang lambat karena masih melewati tiga meja secara manual. Sebagai staf pelayanan, apa yang sebaiknya Anda lakukan?',
    options: {
      A: 'Tetap mengikuti alur manual yang berlaku karena staf pelaksana tidak punya kewenangan mengubah prosedur.',
      B: 'Mencatat titik yang paling menyita waktu, lalu mengusulkan penyederhanaan alur ke atasan saat rapat evaluasi.',
      C: 'Memangkas sendiri tahap verifikasi meja kedua agar warga merasa layanan jadi lebih cepat.',
      D: 'Mengimbau warga agar lebih bersabar menunggu giliran sambil menjelaskan bahwa jumlah petugas verifikasi memang masih terbatas.',
      E: 'Menulis keluhan tentang lambatnya birokrasi kantor di media sosial pribadi agar pimpinan pusat segera turun tangan.'
    },
    answer: 'B',
    scores: { A: 3, B: 5, C: 2, D: 4, E: 1 },
    explanation:
      'Staf tidak boleh memotong prosedur sepihak (C), tetapi tetap bisa ikut mencari jalan keluar. Mengumpulkan data hambatan lalu mengusulkannya lewat rapat resmi (B) memperbaiki layanan sesuai jalur yang benar.',
    tip: 'Jangan memotong SOP sendiri dan jangan mengumbar masalah internal kantor di media sosial. Bawa usulan perbaikan lewat atasan atau forum evaluasi.'
  },
  {
    id: 6,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang warga datang menanyakan layanan yang sebenarnya ditangani dinas lain di gedung sebelah. Ia tampak lelah karena sudah dua kali salah alamat. Apa respons Anda?',
    options: {
      A: 'Memberi tahu singkat bahwa urusan itu bukan kewenangan kantor Anda.',
      B: 'Memintanya mengecek ulang alamat dinas tujuan melalui situs web resmi pemerintah daerah.',
      C: 'Menjelaskan dinas yang tepat, menunjukkan arah gedungnya, dan membantu memastikan nomor kontak layanan di sana.',
      D: 'Memanggil petugas keamanan untuk mengantarkannya tanpa menjelaskan duduk perkaranya.',
      E: 'Tetap menerima berkasnya supaya ia tidak kecewa, lalu menumpuknya di meja sampai nanti ada waktu luang.'
    },
    answer: 'C',
    scores: { A: 2, B: 3, C: 5, D: 4, E: 1 },
    explanation:
      'Walau bukan kewenangan unit Anda, warga tetap perlu diarahkan dengan jelas agar tidak bolak-balik salah tempat. Menerima berkas yang bukan kewenangan (E) justru membuat urusan warga terbengkalai.',
    tip: 'Jika warga salah alamat, bantu arahkan sejelas mungkin tanpa mengambil alih kewenangan dinas lain.'
  },
  {
    id: 7,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Setelah Anda membantu mengurus dokumen seorang pengusaha hingga selesai tepat waktu, ia meletakkan amplop berisi uang di meja Anda sebagai tanda terima kasih. Sikap Anda adalah...',
    options: {
      A: 'Menolaknya dengan sopan karena seluruh layanan publik tidak dipungut biaya tambahan.',
      B: 'Menerimanya saja karena Anda tidak pernah meminta dan pemberian itu bentuk keikhlasan warga.',
      C: 'Menerima amplop tersebut lalu membagi isinya rata kepada rekan satu ruangan agar adil.',
      D: 'Memintanya memasukkan uang itu ke kotak amal masjid kantor supaya tetap bermanfaat tanpa masuk ke kantong pribadi Anda.',
      E: 'Menolaknya dengan suara lantang di depan pengunjung lain supaya ia jera.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 2, D: 3, E: 4 },
    explanation:
      'Segala bentuk pemberian dari penerima layanan termasuk gratifikasi yang dilarang, meski dialihkan ke rekan atau kotak amal. Menolak dengan sopan sambil menjelaskan aturan menjaga integritas sekaligus etika pelayanan.',
    tip: 'Uang terima kasih dari warga tetap terlarang walaupun niatnya dibagi ke rekan atau dimasukkan kotak amal. Tolak dengan sopan.'
  },
  {
    id: 8,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Hasil survei kepuasan masyarakat triwulan terakhir menunjukkan nilai rendah pada kejelasan informasi syarat layanan di unit Anda. Bagaimana tanggapan Anda sebagai staf pelayanan?',
    options: {
      A: 'Menganggap hasil survei kurang akurat karena hanya diisi sebagian kecil pengunjung.',
      B: 'Menunggu arahan tertulis resmi dari kepala dinas sebelum mengubah tampilan informasi.',
      C: 'Mengingatkan warga setiap kali mendaftar agar lebih teliti membaca papan pengumuman lama.',
      D: 'Menjadikan survei itu bahan evaluasi dan mengusulkan infografis syarat yang mudah dibaca di loket serta kanal daring.',
      E: 'Menyerahkan masalah itu sepenuhnya kepada bagian humas karena pembuatan media informasi memang tugas pokok mereka.'
    },
    answer: 'D',
    scores: { A: 1, B: 3, C: 4, D: 5, E: 2 },
    explanation:
      'Masukan publik dipakai untuk memperbaiki layanan, bukan dibantah atau dilempar ke bagian lain. Membuat infografis syarat di loket dan media daring langsung menjawab keluhan warga.',
    tip: 'Bila ada keluhan dari hasil survei, terima masukannya lalu ajukan perbaikan nyata yang mudah dipahami warga.'
  },

  // === JEJARING KERJA (9 - 15) ===
  {
    id: 9,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda masuk dalam tim lintas bidang untuk program digitalisasi arsip daerah. Pada rapat pertama, dua anggota dari bidang berbeda berdebat keras karena sama-sama mempertahankan kepentingan unitnya. Apa yang Anda lakukan?',
    options: {
      A: 'Diam saja sepanjang rapat agar tidak ikut terseret dalam konflik antarbidang.',
      B: 'Mendukung pendapat anggota yang rancangannya paling menguntungkan unit kerja Anda.',
      C: 'Mengusulkan rapat ditunda sementara sampai kedua pihak lebih tenang dan mau saling mengalah.',
      D: 'Melaporkan kedua anggota tersebut kepada pimpinan proyek setelah rapat agar segera diganti dengan perwakilan lain yang lebih mudah diajak kerja sama.',
      E: 'Menengahi keduanya lalu mengarahkan rapat kembali ke tujuan bersama tim.'
    },
    answer: 'E',
    scores: { A: 2, B: 1, C: 4, D: 3, E: 5 },
    explanation:
      'Kerja tim lintas bidang menuntut kemampuan meredam ego unit masing-masing. Menemukan titik temu dan mengembalikan fokus ke target bersama membuat rapat tetap berjalan produktif.',
    tip: 'Saat dua pihak bersitegang dalam tim, ambil peran penengah dengan fokus pada tujuan bersama.'
  },
  {
    id: 10,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Salah satu rekan tim kesulitan menyelesaikan bagian analisis data karena sedang mendapat musibah keluarga, padahal batas pengumpulan laporan tinggal dua hari lagi. Tindakan Anda?',
    options: {
      A: 'Tetap fokus mengerjakan bagian sendiri karena porsi tugas tiap anggota sudah dibagi sejak awal.',
      B: 'Menawarkan bantuan membagi sebagian tugasnya sambil berkoordinasi dengan ketua tim.',
      C: 'Melapor langsung ke pimpinan bahwa rekan tersebut menghambat target tim.',
      D: 'Mengerjakan seluruh bagian analisis datanya diam-diam tanpa memberi tahu ketua tim agar Anda dinilai paling bisa diandalkan.',
      E: 'Memberinya dukungan moral saja tanpa ikut mencampuri pembagian pekerjaannya.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 3, E: 4 },
    explanation:
      'Membantu rekan yang tertimpa musibah sambil memberi tahu ketua tim menjaga target tetap tercapai sekaligus menjaga keterbukaan kerja tim. Mengambil alih diam-diam (D) justru merusak koordinasi.',
    tip: 'Membantu rekan satu tim tetap perlu dilaporkan ke ketua tim agar pembagian kerja jelas dan tidak tumpang tindih.'
  },
  {
    id: 11,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda baru dimutasi ke kantor cabang di daerah lain yang pola komunikasi timnya cukup berbeda dari kantor lama. Apa langkah pertama Anda untuk membangun hubungan kerja?',
    options: {
      A: 'Memperkenalkan diri lebih dulu, mempelajari cara kerja tim baru, dan membuka komunikasi dengan rekan serta atasan.',
      B: 'Menunggu rekan-rekan baru menyapa duluan dan mengajak kerja sama supaya Anda tidak terkesan terlalu ikut campur.',
      C: 'Tetap memakai gaya kerja dari kantor lama karena sudah terbukti berhasil selama ini.',
      D: 'Hanya bergaul dekat dengan rekan yang berasal dari daerah sama dengan Anda.',
      E: 'Fokus menyelesaikan tugas sendiri di meja kerja terlebih dahulu agar tidak melakukan kesalahan pergaulan di minggu-minggu awal penempatan.'
    },
    answer: 'A',
    scores: { A: 5, B: 3, C: 2, D: 1, E: 4 },
    explanation:
      'Pindah ke lingkungan baru menuntut inisiatif untuk mengenal rekan kerja dan menyesuaikan diri dengan pola tim setempat. Menunggu disapa atau hanya bergaul dengan kelompok tertentu menghambat kerja sama.',
    tip: 'Di tempat kerja baru, selalu pilih sikap aktif memperkenalkan diri dan cepat menyesuaikan pola kerja tim.'
  },
  {
    id: 12,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Instansi Anda bekerja sama dengan komunitas lokal dan universitas untuk mengadakan pelatihan UMKM, dan Anda ditunjuk sebagai narahubung (PIC). Bagaimana cara Anda menjaga kelancaran kolaborasi ini?',
    options: {
      A: 'Menyerahkan seluruh urusan teknis acara kepada pihak universitas karena mereka lebih berpengalaman.',
      B: 'Memegang sendiri semua keputusan penting dari pihak instansi supaya koordinasi tidak terhambat oleh terlalu banyak masukan dari mitra.',
      C: 'Menjadwalkan koordinasi rutin dengan pembagian peran yang jelas bagi setiap mitra.',
      D: 'Menghubungi komunitas dan universitas hanya menjelang hari pelaksanaan acara.',
      E: 'Meminta tiap mitra bekerja sendiri sesuai anggaran tanpa rapat gabungan.'
    },
    answer: 'C',
    scores: { A: 3, B: 2, C: 5, D: 4, E: 1 },
    explanation:
      'Kerja sama dengan beberapa pihak berjalan rapi jika pembagian tugas jelas dan komunikasinya dijaga sejak awal. Mendominasi keputusan (B) atau lepas tangan total (A) sama-sama melemahkan kemitraan.',
    tip: 'Sebagai narahubung kerja sama, pastikan ada pembagian peran yang disepakati bersama dan komunikasi rutin, bukan dominasi sepihak.'
  },
  {
    id: 13,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dalam rapat teknis antarinstansi, usulan Anda dikritik tajam oleh perwakilan mitra karena dianggap sulit diterapkan di lapangan. Bagaimana Anda menyikapinya?',
    options: {
      A: 'Mempertahankan usulan itu habis-habisan demi menjaga nama baik instansi Anda.',
      B: 'Memilih pasif di sisa rapat karena merasa gagasan yang sudah Anda siapkan tidak dihargai.',
      C: 'Membalas kritik tersebut dengan membeberkan kelemahan program milik instansi mitra yang sebelumnya juga sering bermasalah.',
      D: 'Menerima kritik dengan tenang, menanyakan kendala lapangannya, lalu memperbaiki usulan bersama.',
      E: 'Langsung menarik seluruh usulan tanpa mengajak forum membahas bagian mana yang masih bisa dipakai.'
    },
    answer: 'D',
    scores: { A: 2, B: 3, C: 1, D: 5, E: 4 },
    explanation:
      'Kritik dari mitra sering kali datang dari pengalaman lapangan yang belum kita lihat. Menggali kendalanya lalu menyempurnakan rancangan bersama menghasilkan keputusan yang lebih realistis.',
    tip: 'Saat ide dikritik di rapat, jangan defensif dan jangan langsung menarik diri. Tanyakan kendalanya lalu perbaiki bersama.'
  },
  {
    id: 14,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Unit Anda kesulitan menyusun rancangan sistem data, sementara Anda punya kenalan lama di instansi lain yang memang ahli di bidang tersebut. Langkah apa yang paling tepat?',
    options: {
      A: 'Meminta kenalan itu membantu secara pribadi di luar jam kerja lalu memberinya imbalan dari kantong sendiri.',
      B: 'Mengerjakan seadanya dengan kemampuan tim internal supaya unit Anda tidak terlihat kurang mampu di hadapan instansi lain.',
      C: 'Menyalin diam-diam dokumen arsitektur data milik instansi kenalan Anda sebagai referensi.',
      D: 'Diam saja dan berharap pimpinan tahu sendiri siapa ahli yang perlu dihubungi.',
      E: 'Mengusulkan ke pimpinan agar mengadakan studi tiru atau kerja sama resmi dengan instansi kenalan itu.'
    },
    answer: 'E',
    scores: { A: 3, B: 4, C: 1, D: 2, E: 5 },
    explanation:
      'Jejaring pribadi bisa dimanfaatkan untuk kepentingan kantor melalui jalur resmi seperti studi tiru atau surat kerja sama. Cara ini jauh lebih aman dan bisa dipertanggungjawabkan dibanding jalur pribadi berbayar.',
    tip: 'Manfaatkan relasi luar kantor lewat mekanisme kelembagaan resmi, bukan lewat transaksi pribadi atau menyalin dokumen tanpa izin.'
  },
  {
    id: 15,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Laporan kegiatan terlambat terkumpul gara-gara salah paham informasi antara tim lapangan dan tim administrasi. Sebagai koordinator, langkah Anda adalah...',
    options: {
      A: 'Mencari tahu dulu tim mana yang paling banyak berbuat salah agar segera diberi teguran keras.',
      B: 'Mempertemukan kedua tim untuk meluruskan data dan merapikan koordinasi.',
      C: 'Meminta tim administrasi langsung menyesuaikan angka seadanya tanpa menunggu konfirmasi lapangan supaya laporan cepat diserahkan.',
      D: 'Melapor ke pimpinan bahwa keterlambatan ini murni kesalahan tim lapangan.',
      E: 'Menunda penyerahan laporan sampai kedua tim membereskan masalahnya sendiri.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 3, D: 1, E: 4 },
    explanation:
      'Tugas koordinator adalah menyelesaikan hambatan di lapangan dan memperbaiki cara kerja, bukan sibuk mencari siapa yang salah. Mempertemukan kedua pihak sekaligus merapikan alur komunikasi mencegah masalah terulang.',
    tip: 'Kalau dua tim salah paham, satukan mereka untuk bereskan target dulu, lalu rapikan jalur koordinasinya.'
  },

  // === SOSIAL BUDAYA (16 - 22) ===
  {
    id: 16,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Anda ditugaskan menyosialisasikan program sanitasi sehat di desa adat yang warganya kuat memegang tradisi dan cukup curiga pada pendatang. Pendekatan mana yang paling tepat?',
    options: {
      A: 'Menemui tokoh adat dan warga setempat dulu untuk berdialog dan menyelaraskan pesan program dengan kebiasaan lokal.',
      B: 'Langsung memaparkan materi sesuai modul pusat karena program sanitasi ini bersifat wajib.',
      C: 'Meminta aparat kepolisian mendampingi sepanjang sosialisasi agar warga mau hadir dan patuh.',
      D: 'Membagikan brosur dari rumah ke rumah saja tanpa pertemuan besar agar tidak memicu perdebatan.',
      E: 'Mengusulkan kepada atasan agar desa adat itu dicoret dari daftar sasaran program.'
    },
    answer: 'A',
    scores: { A: 5, B: 3, C: 2, D: 4, E: 1 },
    explanation:
      'Di masyarakat adat, melibatkan tokoh setempat sejak awal membuka kepercayaan warga. Pesan program pun lebih mudah diterima jika disampaikan sesuai nilai dan kebiasaan lokal.',
    tip: 'Untuk tugas di desa adat atau daerah baru, selalu mulai dengan berdialog bersama tokoh adat dan tokoh masyarakat setempat.'
  },
  {
    id: 17,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Rekan baru di ruangan Anda berbicara dengan nada cukup keras karena bawaan logat daerahnya. Beberapa pegawai lain jadi kurang nyaman karena mengira ia sering marah. Sikap Anda?',
    options: {
      A: 'Menjaga jarak dari rekan baru itu supaya tidak terjadi salah paham dengan Anda.',
      B: 'Menegur rekan baru tersebut agar segera mengubah logat bicaranya supaya cocok dengan kebiasaan pegawai lama di kantor.',
      C: 'Menjelaskan ke rekan lain bahwa intonasi itu bawaan budaya daerahnya, sambil tetap berkomunikasi akrab dengannya.',
      D: 'Membicarakan cara bicaranya bersama pegawai lain saat jam makan siang.',
      E: 'Membiarkannya saja karena lama-kelamaan ia pasti sadar sendiri nadanya terlalu keras.'
    },
    answer: 'C',
    scores: { A: 2, B: 3, C: 5, D: 1, E: 4 },
    explanation:
      'Perbedaan logat dan intonasi adalah hal wajar di lingkungan kerja yang beragam. Meluruskan salah paham antarrekan tanpa menyudutkan rekan baru mencegah terbentuknya prasangka di kantor.',
    tip: 'Jadilah penengah yang meluruskan kesalahpahaman budaya di kantor tanpa memaksa rekan baru menghilangkan ciri daerahnya.'
  },
  {
    id: 18,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Jadwal rapat evaluasi proyek berbenturan dengan waktu ibadah penting bagi seorang anggota tim yang agamanya berbeda dengan mayoritas peserta. Sebagai pemimpin rapat, apa keputusan Anda?',
    options: {
      A: 'Tetap menjalankan rapat sesuai jadwal semula karena keputusan forum sebaiknya mengikuti kesepakatan mayoritas peserta.',
      B: 'Mengizinkan rekan tersebut tidak hadir rapat dan cukup membaca salinan notulennya.',
      C: 'Meminta rekan tersebut menunda ibadahnya demi target proyek bersama.',
      D: 'Menggeser jadwal atau memberi jeda agar ia tetap bisa beribadah dan ikut rapat.',
      E: 'Membatalkan rapat hari itu juga tanpa menentukan jadwal pengganti yang jelas.'
    },
    answer: 'D',
    scores: { A: 2, B: 4, C: 1, D: 5, E: 3 },
    explanation:
      'Mengatur ulang jadwal atau memberi jeda membuat hak beribadah tetap terjaga sekaligus memastikan semua anggota bisa menyumbang pendapat. Sekadar mengizinkan absen (B) memang sopan, tetapi mengurangi partisipasinya dalam rapat.',
    tip: 'Saat jadwal kerja bentrok dengan ibadah rekan, opsi terbaik adalah mengatur ulang jadwal atau memberi jeda supaya ia tetap bisa hadir.'
  },
  {
    id: 19,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Dalam kunjungan kerja ke daerah lain, tuan rumah menyuguhkan makanan khas setempat yang aromanya cukup menyengat dan asing bagi Anda, tetapi halal serta aman dimakan. Apa yang akan Anda lakukan?',
    options: {
      A: 'Menolaknya langsung di depan tuan rumah karena tidak sesuai selera Anda.',
      B: 'Mengambil sedikit ke piring agar tampak sopan, lalu diam-diam membuangnya saat tuan rumah sedang sibuk melayani tamu lain.',
      C: 'Meminta tuan rumah memesankan makanan cepat saji dari luar untuk Anda.',
      D: 'Tidak menyentuh hidangan sama sekali dan hanya minum air putih sepanjang acara.',
      E: 'Mencicipinya secukupnya sebagai bentuk menghargai jamuan dan budaya tuan rumah.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
    explanation:
      'Selama makanan itu halal dan aman bagi kesehatan, mencicipi secukupnya adalah cara sederhana menghormati tuan rumah. Menolak terang-terangan atau membuang makanan justru menyinggung perasaan mereka.',
    tip: 'Di jamuan daerah, selama hidangan halal dan aman, cicipi secukupnya untuk menghargai tuan rumah.'
  },
  {
    id: 20,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Di grup pesan tidak resmi kantor, ramai dibahas perselisihan warga yang mulai menyerempet isu SARA. Beberapa rekan bahkan ikut menulis komentar yang menyudutkan kelompok tertentu. Sikap Anda?',
    options: {
      A: 'Ikut menimpali perdebatan dengan membela pandangan kelompok yang menurut Anda benar.',
      B: 'Mengingatkan rekan dengan sopan agar tidak membawa isu SARA.',
      C: 'Langsung keluar dari grup pesan kantor tanpa berpamitan.',
      D: 'Diam saja dan membaca seluruh percakapan tanpa ikut berkomentar.',
      E: 'Mengambil tangkapan layar percakapan yang memanas itu lalu mengunggahnya ke media sosial pribadi sebagai pengingat publik.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 3, D: 4, E: 2 },
    explanation:
      'Ketika percakapan mulai mengarah ke isu SARA, diam saja atau keluar grup tidak meredakan keadaan. Mengingatkan rekan dengan bahasa yang sopan membantu menenangkan suasana dan menjaga kerukunan.',
    tip: 'Jangan diam saja atau ikut terpancing saat isu SARA muncul di grup kantor. Ingatkan rekan dengan tenang dan sopan.'
  },
  {
    id: 21,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Warga di kompleks tempat tinggal Anda sedang kerja bakti membersihkan selokan menjelang musim hujan. Anda baru saja pulang dari dinas luar kota dan badan terasa cukup lelah. Bagaimana sikap Anda?',
    options: {
      A: 'Tetap ikut membantu semampunya sambil menyapa tetangga, atau menyumbang konsumsi bila fisik tidak kuat kerja berat.',
      B: 'Langsung istirahat di rumah karena sudah lelah bekerja dinas sepanjang minggu.',
      C: 'Menitipkan uang ke ketua RT agar nama Anda tetap tercatat hadir tanpa perlu keluar rumah.',
      D: 'Menutup tirai rumah agar warga mengira Anda masih berada di luar kota.',
      E: 'Protes di grup warga karena jadwal kerja bakti selalu ditetapkan mendadak tanpa menanyakan kesiapan warga yang sering dinas luar.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 4, D: 3, E: 1 },
    explanation:
      'Hadir langsung menyapa warga dan ikut membantu sesuai kondisi fisik menjaga hubungan baik dengan tetangga. Menitip uang saja (C) memang masih bentuk kepedulian, tetapi kehadiran langsung lebih membangun keakraban.',
    tip: 'Dalam kegiatan gotong royong warga, hadir dan ikut membantu sesuai kemampuan selalu bernilai lebih tinggi dibanding sekadar menitip uang.'
  },
  {
    id: 22,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Anda memimpin tim penyuluhan di wilayah perbatasan, namun sebagian besar warga lebih lancar berbahasa daerah dibanding bahasa Indonesia. Cara komunikasi mana yang paling tepat Anda pakai?',
    options: {
      A: 'Tetap menyampaikan materi memakai istilah resmi bahasa Indonesia agar sesuai format laporan pusat.',
      B: 'Meminta warga yang belum lancar berbahasa Indonesia untuk belajar dulu sebelum mengikuti kegiatan penyuluhan berikutnya.',
      C: 'Mengajak kader lokal sebagai penerjemah pendamping dan memakai alat peraga visual.',
      D: 'Mempersingkat waktu pemaparan agar acara cepat selesai.',
      E: 'Membagikan cetakan salinan presentasi kepada warga tanpa penjelasan lisan.'
    },
    answer: 'C',
    scores: { A: 3, B: 1, C: 5, D: 2, E: 4 },
    explanation:
      'Penyuluhan baru berhasil kalau warga mengerti isinya. Melibatkan kader setempat sebagai penerjemah dan memakai gambar atau alat peraga menjembatani kendala bahasa di lapangan.',
    tip: 'Menghadapi kendala bahasa daerah di lapangan, libatkan kader lokal sebagai penerjemah dan bantu dengan alat peraga visual.'
  },

  // === TEKNOLOGI INFORMASI DAN KOMUNIKASI (23 - 29) ===
  {
    id: 23,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Kantor Anda mulai mewajibkan aplikasi pelaporan kinerja berbasis cloud bulan depan. Beberapa pegawai senior tampak kesulitan menggunakannya. Sebagai pegawai yang lebih paham teknologi, apa tindakan Anda?',
    options: {
      A: 'Fokus mempelajari aplikasi untuk pekerjaan sendiri agar nilai kinerja Anda tetap tinggi.',
      B: 'Mengusulkan ke pimpinan agar pegawai senior tetap diizinkan mengumpulkan laporan di atas kertas seperti kebiasaan lama.',
      C: 'Mengerjakan semua laporan pegawai senior lewat akun mereka agar target unit cepat beres.',
      D: 'Membuat panduan ringkas dan mendampingi rekan senior memakai aplikasi itu.',
      E: 'Menunggu bagian TI mengadakan jadwal pelatihan resmi untuk semua pegawai.'
    },
    answer: 'D',
    scores: { A: 3, B: 2, C: 1, D: 5, E: 4 },
    explanation:
      'Membantu rekan senior lewat panduan ringkas dan pendampingan mendorong mereka ikut mandiri memakai sistem baru. Opsi C bernilai paling rendah karena memakai akun orang lain melanggar aturan keamanan data.',
    tip: 'Hati-hati jebakan di soal TIK: mendampingi rekan belajar aplikasi bernilai 5, sedangkan mengambil alih akunnya bernilai 1 karena melanggar keamanan akun.'
  },
  {
    id: 24,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Anda menerima email mengatasnamakan admin kepegawaian yang meminta Anda mengganti kata sandi lewat tautan dalam waktu dua jam, kalau tidak akun akan diblokir. Alamat domain pengirim terlihat agak janggal. Langkah Anda?',
    options: {
      A: 'Segera membuka tautan itu dan mengganti kata sandi sesuai petunjuk agar akun kepegawaian Anda tidak terblokir.',
      B: 'Mengabaikan email tersebut begitu saja tanpa memberi tahu siapa pun.',
      C: 'Meneruskan email beserta tautannya ke grup kantor untuk menanyakan apakah rekan lain sudah mengkliknya.',
      D: 'Membalas langsung email pengirim untuk menanyakan kebenaran informasinya.',
      E: 'Tidak mengklik tautan itu, lalu mengonfirmasi dan melaporkannya ke tim TI resmi kantor.'
    },
    answer: 'E',
    scores: { A: 1, B: 4, C: 2, D: 3, E: 5 },
    explanation:
      'Email dengan ancaman blokir dan domain janggal adalah ciri khas phishing. Tidak mengklik tautan lalu melapor ke tim TI melindungi akun Anda sekaligus mencegah rekan lain tertipu.',
    tip: 'Begitu melihat indikasi phishing, jangan klik tautannya, cek ke kanal resmi, lalu laporkan ke tim TI agar pegawai lain bisa diperingatkan.'
  },
  {
    id: 25,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Pengolahan data bulanan di unit Anda masih dilakukan dengan menyalin manual dari puluhan berkas terpisah, sehingga sering salah ketik dan makan waktu tiga hari. Inisiatif apa yang paling tepat?',
    options: {
      A: 'Tetap menjalankan cara manual karena pola itu sudah dipakai bertahun-tahun tanpa protes.',
      B: 'Membuat templat rumus sederhana di aplikasi resmi kantor, lalu mengusulkan pemakaiannya ke atasan setelah diuji.',
      C: 'Mengunggah semua data mentah kantor ke situs AI gratis agar langsung dirangkum.',
      D: 'Mengajukan penambahan tenaga honorer khusus untuk membantu mengetik ulang data.',
      E: 'Mengurangi sebagian variabel data yang diinput agar laporan selesai lebih cepat.'
    },
    answer: 'B',
    scores: { A: 3, B: 5, C: 1, D: 4, E: 2 },
    explanation:
      'Otomatisasi memakai perangkat resmi kantor memangkas kesalahan ketik tanpa mengorbankan keamanan data. Mengunggah data mentah instansi ke layanan publik gratis (C) berisiko membocorkan data rahasia.',
    tip: 'Perbaikan kerja berbasis teknologi harus tetap memakai perangkat resmi kantor. Jangan mengunggah data internal ke situs publik.'
  },
  {
    id: 26,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Saat Anda memaparkan laporan penting dalam rapat daring, koneksi internet kantor tiba-tiba terganggu dan suara Anda putus-putus. Apa tindakan cepat Anda?',
    options: {
      A: 'Beralih ke tethering ponsel, mematikan kamera sementara, lalu mengirim fail paparan di chat rapat.',
      B: 'Langsung keluar dari rapat dan menunggu hingga koneksi internet kantor kembali normal.',
      C: 'Tetap meneruskan pemaparan sampai halaman terakhir meski beberapa peserta sudah mengeluh tidak bisa mendengar suara Anda.',
      D: 'Meminta rapat dibatalkan dan dijadwalkan ulang minggu depan.',
      E: 'Menyalahkan penyedia layanan internet kantor di forum rapat agar peserta memaklumi.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 3, D: 4, E: 1 },
    explanation:
      'Mengganti koneksi ke tethering, mematikan video untuk menghemat bandwidth, dan mengirim bahan paparan membuat rapat tetap berjalan tanpa membuang waktu peserta.',
    tip: 'Saat gangguan teknis terjadi di rapat daring, cari solusi cepat agar pesan tetap tersampaikan, bukan menunda rapat atau menyalahkan jaringan.'
  },
  {
    id: 27,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Seorang rekan kerja meminta Anda mengirim berkas data pribadi penerima bantuan sosial lewat aplikasi pesan pribadi karena ia ingin mengerjakannya di rumah. Bagaimana sikap Anda?',
    options: {
      A: 'Langsung mengirimkannya agar pekerjaan rekan Anda cepat selesai.',
      B: 'Mengirimkannya lewat pesan pribadi dengan syarat ia berjanji menghapus failnya begitu pekerjaan selesai.',
      C: 'Menolak mengirim lewat chat pribadi dan mengarahkannya mengakses berkas melalui portal resmi kantor.',
      D: 'Menolak permintaannya tanpa memberi alternatif akses apa pun sehingga pekerjaannya terhenti di rumah.',
      E: 'Mengirimkan sebagian data penerima saja lewat pesan pribadi agar risiko kebocoran informasi tidak terlalu besar.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 4, E: 3 },
    explanation:
      'Data pribadi warga dilindungi UU Perlindungan Data Pribadi dan tidak boleh dikirim lewat jalur pribadi yang tidak aman. Mengarahkan akses lewat portal resmi menjaga keamanan data sekaligus tetap mendukung pekerjaan rekan.',
    tip: 'Untuk permintaan data sensitif lewat jalur pribadi, tolak dengan jelas lalu arahkan ke portal resmi kantor.'
  },
  {
    id: 28,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Atasan meminta Anda memakai aplikasi analisis data baru yang belum pernah Anda kenal sebelumnya untuk membuat dasbor pimpinan dalam satu minggu. Apa tanggapan Anda?',
    options: {
      A: 'Menolak penugasan itu karena latar belakang pendidikan Anda bukan dari bidang teknologi informasi.',
      B: 'Tetap menyusun laporan memakai tabel lama yang sudah biasa dipakai.',
      C: 'Membayar jasa kenalan di luar kantor secara diam-diam untuk mengerjakannya dengan biaya pribadi.',
      D: 'Menerima tugas, belajar mandiri, dan bertanya ke tim TI bila perlu.',
      E: 'Meminta kantor membiayai kursus formal terlebih dahulu sebelum Anda bersedia mengerjakan dasbor dengan aplikasi baru tersebut.'
    },
    answer: 'D',
    scores: { A: 1, B: 3, C: 2, D: 5, E: 4 },
    explanation:
      'Pegawai perlu siap belajar perangkat baru saat dibutuhkan pekerjaan. Belajar dari dokumentasi resmi dan berdiskusi dengan tim TI internal jauh lebih tepat dibanding menolak atau menyerahkan data kantor ke pihak luar.',
    tip: 'Menghadapi aplikasi kerja baru, pilih sikap mau belajar mandiri dan berdiskusi dengan tim internal kantor.'
  },
  {
    id: 29,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Sebagai admin media sosial resmi instansi, Anda melihat komentar warganet yang menyebarkan jadwal layanan yang keliru dan mulai dipercaya banyak pengikut lain. Tindakan apa yang Anda ambil?',
    options: {
      A: 'Menghapus komentar tersebut dan langsung memblokir akun pengirimnya.',
      B: 'Membiarkannya saja karena masyarakat seharusnya mengecek sendiri jadwal terbaru di situs web resmi instansi.',
      C: 'Membalas komentar itu dengan kalimat sindiran agar warganet lebih teliti membaca.',
      D: 'Menutup kolom komentar pada seluruh unggahan media sosial instansi agar tidak ada lagi warganet yang menulis info salah.',
      E: 'Membalas komentar dengan sopan memakai jadwal resmi, lalu menyematkan pengumuman yang benar di atas.'
    },
    answer: 'E',
    scores: { A: 2, B: 3, C: 1, D: 4, E: 5 },
    explanation:
      'Informasi keliru di media sosial resmi perlu diluruskan dengan cepat dan sopan agar publik mendapat kepastian. Menghapus komentar atau menutup semua kolom komentar justru menimbulkan kecurigaan warga.',
    tip: 'Kalau ada info salah di media sosial instansi, luruskan dengan sopan pakai data resmi dan pastikan pengumuman mudah dilihat.'
  },

  // === PROFESIONALISME (30 - 37) ===
  {
    id: 30,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda sedang merampungkan laporan keuangan akhir bulan yang harus masuk pukul 16.00. Pukul 14.00, atasan tiba-tiba memberi tugas tambahan mendesak untuk bahan rapat besok pagi. Bagaimana sikap Anda?',
    options: {
      A: 'Menolak tugas tambahan tersebut karena jadwal kerja Anda sore itu sudah penuh.',
      B: 'Membahas prioritas dengan atasan lalu mengatur waktu agar keduanya selesai rapi.',
      C: 'Langsung menghentikan laporan keuangan dan pindah mengerjakan tugas baru tanpa memberi tahu atasan soal tenggat pukul 16.00.',
      D: 'Mengerjakan keduanya dengan buru-buru walaupun ketelitian angka berkurang.',
      E: 'Melimpahkan laporan keuangan kepada mahasiswa magang tanpa memeriksa ulang hasilnya.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 3, D: 4, E: 1 },
    explanation:
      'Saat dua pekerjaan mendesak bentrok, sampaikan kondisi tenggat kepada atasan agar urutan prioritasnya jelas. Setelah itu, atur waktu dengan baik supaya kedua laporan selesai tanpa mengorbankan ketelitian.',
    tip: 'Jangan langsung menolak tugas mendadak dan jangan pula mengerjakan asal cepat. Diskusikan urutan prioritas dengan atasan.'
  },
  {
    id: 31,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda baru sadar ada salah hitung cukup besar pada laporan yang sudah terkirim ke pimpinan satu jam lalu, sementara pimpinan belum sempat membukanya. Apa yang akan Anda lakukan?',
    options: {
      A: 'Segera melapor jujur kepada pimpinan, menarik atau merevisi berkas dengan angka yang benar, lalu mengecek ulang.',
      B: 'Berharap pimpinan tidak menyadari kesalahan hitung itu karena tabel angkanya cukup rumit.',
      C: 'Menunggu sampai pimpinan menegur lebih dulu, baru memperbaiki datanya.',
      D: 'Mengatakan kepada pimpinan bahwa angka yang keliru tersebut berasal dari kiriman rekan kerja lain.',
      E: 'Mengganti fail laporan di sistem secara diam-diam tanpa memberi tahu pimpinan.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 3, D: 1, E: 4 },
    explanation:
      'Mengakui kekeliruan lebih awal dan langsung mengirim revisi mencegah pimpinan mengambil keputusan dari data yang salah. Menutupi kesalahan atau melempar ke rekan lain merusak kepercayaan kerja.',
    tip: 'Begitu menemukan kesalahan pada pekerjaan sendiri, akui langsung ke atasan dan segera kirim perbaikannya.'
  },
  {
    id: 32,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Saat Anda menjadi panitia pengadaan barang kantor, seorang perwakilan vendor menawarkan komisi khusus agar perusahaannya diloloskan pada tahap evaluasi administrasi. Sikap Anda?',
    options: {
      A: 'Menolak tawarannya secara halus lalu merahasiakan kejadian itu agar vendor tidak malu.',
      B: 'Mempertimbangkan tawarannya selama kualitas barang vendor tersebut memang tergolong bagus.',
      C: 'Menolak tegas tawaran itu, tetap menilai sesuai aturan, dan melaporkannya lewat jalur pengaduan instansi.',
      D: 'Menerima uang komisi tersebut dengan niat menyumbangkannya ke kas sosial kantor agar tidak dipakai untuk kepentingan pribadi.',
      E: 'Mengundurkan diri dari kepanitiaan pengadaan tanpa menjelaskan alasannya.'
    },
    answer: 'C',
    scores: { A: 4, B: 2, C: 5, D: 1, E: 3 },
    explanation:
      'Tawaran suap dalam pengadaan wajib ditolak sekaligus dilaporkan melalui saluran pengawasan kantor. Menolak diam-diam (A) masih membiarkan vendor mencoba menyuap panitia lain.',
    tip: 'Menghadapi percobaan suap, menolak saja baru poin 4; menolak tegas dan melapor ke saluran resmi mendapat poin 5.'
  },
  {
    id: 33,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Pada hari terakhir sebelum keberangkatan, atasan membatalkan keikutsertaan Anda pada pelatihan bergengsi di luar kota karena ada tugas kantor mendesak yang membutuhkan keahlian Anda. Bagaimana sikap Anda?',
    options: {
      A: 'Mengerjakan tugas mendesak itu dengan setengah hati karena merasa kecewa.',
      B: 'Memaksa tetap berangkat pelatihan karena surat undangan sudah terbit atas nama Anda.',
      C: 'Mengajukan cuti mendadak beberapa hari sebagai bentuk protes atas keputusan atasan yang membatalkan keberangkatan Anda.',
      D: 'Menerima keputusan itu dengan lapang dada, menuntaskan tugas kantor, lalu menanyakan peluang pelatihan berikutnya.',
      E: 'Bersedia membatalkan keberangkatan asalkan atasan memberi tambahan insentif khusus.'
    },
    answer: 'D',
    scores: { A: 2, B: 3, C: 1, D: 5, E: 4 },
    explanation:
      'Kepentingan dinas yang mendesak didahulukan di atas agenda pengembangan diri. Menuntaskan tugas dengan baik sambil menanyakan jadwal pelatihan berikutnya menunjukkan sikap dewasa tanpa pamrih.',
    tip: 'Bila tugas dinas mendesak bentrok dengan pelatihan, dahulukan tugas kantor dengan lapang dada tanpa menuntut imbalan tambahan.'
  },
  {
    id: 34,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda kerap melihat rekan dekat di kantor hanya melakukan presensi pagi lalu pergi mengurus bisnis pribadinya hingga sore. Sebagai sesama pegawai, apa langkah Anda?',
    options: {
      A: 'Membiarkannya saja karena urusan kehadiran adalah tanggung jawab pribadi dan belum mengganggu pekerjaan Anda.',
      B: 'Ikut melakukan hal serupa karena pengawasan kehadiran di kantor cukup longgar.',
      C: 'Menegurnya dengan nada keras di hadapan seluruh pegawai saat rapat rutin agar menjadi contoh bagi yang lain.',
      D: 'Menceritakan kebiasaan buruknya kepada rekan lain supaya ia mendapat sanksi sosial.',
      E: 'Mengingatkannya baik-baik secara pribadi, lalu melapor ke atasan bila tetap berulang dan merugikan unit.'
    },
    answer: 'E',
    scores: { A: 3, B: 1, C: 4, D: 2, E: 5 },
    explanation:
      'Penegakan disiplin antarrekan dilakukan bertahap: ingatkan dulu secara pribadi dengan sopan. Bila kebiasaannya terus berulang dan mengganggu kerja unit, baru bawa ke atasan melalui jalur resmi.',
    tip: 'Rekan melanggar disiplin? Tegur pribadi dulu dengan sopan, lalu laporkan ke atasan jika tidak berubah.'
  },
  {
    id: 35,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Tugas harian Anda selesai dua jam lebih cepat dari jam pulang, padahal beberapa rekan di subbagian Anda masih kewalahan mengejar target laporan triwulan. Apa yang Anda lakukan?',
    options: {
      A: 'Bersantai membuka media sosial di ponsel karena seluruh pekerjaan yang menjadi tanggung jawab Anda hari itu sudah selesai.',
      B: 'Memeriksa ulang hasil kerja Anda, lalu menawarkan bantuan ke rekan yang masih sibuk atau menyiapkan rencana besok.',
      C: 'Meminta izin pulang lebih awal agar waktu di kantor tidak terbuang sia-sia.',
      D: 'Keluar diam-diam ke kafe dekat kantor sampai menjelang presensi pulang.',
      E: 'Membaca buku hiburan di ruang rapat sampai jam kerja berakhir.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 3, D: 1, E: 4 },
    explanation:
      'Jam kerja dimanfaatkan untuk memastikan hasil pekerjaan sendiri bebas kesalahan, lalu membantu rekan yang masih mengejar tenggat atau menyiapkan pekerjaan esok hari.',
    tip: 'Pekerjaan selesai lebih awal bukan alasan bersantai di jam kerja. Cek ulang hasilnya, lalu bantu tim atau siapkan tugas besok.'
  },
  {
    id: 36,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Menjelang pilkada, teman dekat Anda yang menjadi tim sukses salah satu pasangan calon meminta Anda membagikan poster kampanye di status media sosial pribadi. Sebagai ASN, sikap Anda adalah...',
    options: {
      A: 'Menolak dengan sopan sambil menjelaskan aturan netralitas ASN.',
      B: 'Membagikannya khusus untuk daftar kontak teman dekat saja agar tidak diketahui kantor.',
      C: 'Menyetujui permintaannya dengan syarat unggahan kampanye itu dipasang memakai akun anonim yang tidak mencantumkan nama Anda.',
      D: 'Memberi tanda suka saja pada unggahan kampanyenya sebagai dukungan diam-diam.',
      E: 'Menyarankannya meminta tolong kepada kenalan ASN lain di instansi berbeda.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 1, D: 3, E: 4 },
    explanation:
      'UU ASN mewajibkan pegawai tetap netral di dunia nyata maupun media sosial. Sekadar menekan tombol suka (D) atau memakai akun anonim (C) tetap terhitung pelanggaran netralitas.',
    tip: 'Netralitas ASN berlaku penuh di media sosial: jangan membagikan materi kampanye, jangan memberi like, dan jangan memakai akun anonim.'
  },
  {
    id: 37,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Penilaian kinerja Anda dari atasan pada indikator ketepatan analisis ternyata lebih rendah dari perkiraan Anda. Bagaimana respons yang paling tepat?',
    options: {
      A: 'Memprotes hasil penilaian itu karena Anda merasa paling sering lembur di kantor.',
      B: 'Menerima nilai tersebut tanpa bertanya apa-apa, tetapi semangat kerja ikut turun karena merasa usaha tidak dihargai.',
      C: 'Menerima penilaian dengan terbuka, meminta masukan bagian yang kurang, lalu menyusun rencana perbaikan.',
      D: 'Membanding-bandingkan hasil kerja Anda dengan rekan lain yang nilainya lebih tinggi untuk membuktikan penilaian tidak adil.',
      E: 'Mengajukan permohonan pindah unit kerja agar mendapat atasan yang berbeda.'
    },
    answer: 'C',
    scores: { A: 2, B: 3, C: 5, D: 1, E: 4 },
    explanation:
      'Penilaian yang kurang memuaskan dipakai sebagai bahan belajar. Menanyakan bagian spesifik yang perlu diperbaiki lalu menyusun langkah perbaikannya membantu kinerja meningkat di periode berikutnya.',
    tip: 'Saat nilai kinerja turun, jangan defensif atau patah semangat. Minta masukan spesifik dari atasan lalu buat rencana perbaikan.'
  },

  // === ANTI RADIKALISME (38 - 45) ===
  {
    id: 38,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Anda mengetahui seorang rekan baru diam-diam membagikan tautan kajian daring yang mengajak menolak Pancasila dan mengganti dasar negara. Langkah Anda?',
    options: {
      A: 'Membiarkannya saja karena setiap pegawai punya kebebasan pribadi mengikuti kajian di luar jam kantor.',
      B: 'Mengajak rekan lain mengucilkannya dari pergaulan kantor agar ia tidak betah dan keluar sendiri.',
      C: 'Ikut menyimak tautan kajian daring tersebut beberapa kali sekadar menambah wawasan.',
      D: 'Mengajaknya bicara baik-baik soal komitmen Pancasila lalu melapor ke atasan.',
      E: 'Memarahinya secara terbuka di depan seluruh pegawai saat apel pagi agar menjadi peringatan keras bagi semua orang.'
    },
    answer: 'D',
    scores: { A: 1, B: 3, C: 2, D: 5, E: 4 },
    explanation:
      'Indikasi paham anti-Pancasila di lingkungan ASN perlu ditangani lewat dialog persuasif sekaligus dilaporkan ke atasan atau unit pembinaan. Membiarkannya (A) berbahaya, sedangkan mengucilkan atau mempermalukan di depan umum (B, E) tidak menyelesaikan akar masalah.',
    tip: 'Jika melihat rekan terpapar paham anti-Pancasila, ajak bicara baik-baik lalu laporkan lewat jalur pembinaan resmi.'
  },
  {
    id: 39,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Di grup pesan warga perumahan, beredar pesan berantai yang menuduh pemerintah sengaja menindas kelompok tertentu dan menghasut warga melakukan aksi kekerasan. Apa tindakan Anda?',
    options: {
      A: 'Segera meneruskan pesan berantai tersebut ke grup lain untuk menanyakan kebenarannya.',
      B: 'Langsung menghapus pesan itu dari ponsel Anda tanpa menulis tanggapan apa pun.',
      C: 'Keluar dari grup perumahan saat itu juga supaya nama Anda tidak ikut terseret bila terjadi keributan di kemudian hari.',
      D: 'Membalas pesan dengan emosi dan langsung menuduh pengirimnya sebagai pelaku kejahatan.',
      E: 'Mengecek fakta di sumber resmi, meluruskan info dengan tenang di grup, lalu meredam ajakan kekerasan.'
    },
    answer: 'E',
    scores: { A: 1, B: 4, C: 3, D: 2, E: 5 },
    explanation:
      'Pesan hasutan di grup warga harus diluruskan memakai informasi resmi agar tidak memicu keributan. Meneruskannya ke grup lain (A) justru ikut menyebarkan provokasi.',
    tip: 'Menghadapi hoaks provokatif di grup, cek dulu ke sumber resmi, luruskan dengan tenang, dan cegah warga terpancing kekerasan.'
  },
  {
    id: 40,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Saat makan siang di kantin kantor, seorang rekan mengatakan bahwa hormat kepada bendera Merah Putih saat upacara tidak ada gunanya sehingga ia selalu mencari alasan untuk absen. Bagaimana respons Anda?',
    options: {
      A: 'Menyetujui pendapatnya karena tugas terpenting pegawai hanyalah menyelesaikan pekerjaan harian.',
      B: 'Menjelaskan dengan tenang bahwa hormat bendera adalah penghargaan atas perjuangan bangsa dan kesetiaan ASN pada NKRI.',
      C: 'Diam saja agar suasana makan siang di kantin tetap nyaman.',
      D: 'Menertawakan pendapatnya di depan pegawai lain yang duduk semeja.',
      E: 'Langsung melaporkannya ke aparat penegak hukum tanpa mengajaknya berdiskusi lebih dulu.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 3, D: 2, E: 4 },
    explanation:
      'Salah paham mengenai simbol negara lebih efektif diluruskan lewat obrolan tenang yang menjelaskan maknanya. Menertawakan (D) atau langsung melapor ke aparat tanpa dialog (E) justru memicu sikap defensif.',
    tip: 'Bila rekan keliru memahami simbol negara, luruskan dulu dengan penjelasan tenang tentang nilai kebangsaan.'
  },
  {
    id: 41,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Kantor Anda mengadakan pembinaan moderasi beragama dan wawasan kebangsaan untuk seluruh pegawai. Seorang rekan mengajak Anda membolos karena menganggap acara itu cuma formalitas. Sikap Anda?',
    options: {
      A: 'Menolak ajakannya, tetap hadir, dan mengajaknya ikut serta.',
      B: 'Mengikuti ajakannya membolos karena materi wawasan kebangsaan sudah pernah dipelajari sejak sekolah.',
      C: 'Datang sebentar hanya untuk mengisi daftar hadir lalu pulang.',
      D: 'Tetap hadir seorang diri tanpa peduli apakah rekan tersebut ikut atau tidak.',
      E: 'Melaporkan ajakan membolosnya kepada panitia acara sebelum sempat menasihatinya.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 2, D: 4, E: 3 },
    explanation:
      'Menolak ajakan membolos sambil tetap hadir sendiri sudah baik (D), tetapi membujuk rekan ikut serta memberi dampak positif yang lebih luas bagi kebersamaan di kantor (A).',
    tip: 'Bedakan poin 5 dan 4: poin 5 menjaga komitmen diri sendiri sekaligus mengajak rekan ke arah yang baik.'
  },
  {
    id: 42,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Di lingkungan tempat tinggal Anda ada kelompok eksklusif yang melarang anggotanya bergaul dengan warga berbeda keyakinan dan mulai menyebarkan ajaran intoleran ke remaja setempat. Sebagai warga sekaligus ASN, langkah Anda?',
    options: {
      A: 'Tidak ikut campur selama keluarga Anda sendiri tidak diganggu oleh kelompok tersebut.',
      B: 'Mendatangi tempat kumpul kelompok itu sendirian untuk membubarkan kegiatan mereka.',
      C: 'Berkoordinasi dengan RT/RW, tokoh warga, dan aparat setempat untuk langkah bersama.',
      D: 'Mengajak warga sekitar mengusir paksa seluruh anggota kelompok itu dari perumahan.',
      E: 'Mengunggah kecurigaan Anda beserta foto lokasi kegiatan kelompok tersebut di media sosial agar cepat viral dan ditangani.'
    },
    answer: 'C',
    scores: { A: 2, B: 3, C: 5, D: 1, E: 4 },
    explanation:
      'Gejala intoleransi di lingkungan warga harus ditangani lewat kerja sama dengan pengurus lingkungan, tokoh masyarakat, dan aparat. Main hakim sendiri (B, D) justru melanggar hukum dan memicu keributan.',
    tip: 'Tangani paham eksklusif di lingkungan lewat jalur RT/RW, tokoh warga, dan aparat, jangan bertindak sendiri atau main hakim sendiri.'
  },
  {
    id: 43,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Saat menjadi panitia rekrutmen tenaga pendukung kantor, Anda menemukan jejak digital seorang pelamar yang berkali-kali mengunggah ujaran kebencian terhadap Pancasila dan kelompok minoritas. Apa yang Anda lakukan?',
    options: {
      A: 'Tetap meloloskannya ke tahap berikutnya asalkan nilai tes akademiknya memang paling tinggi.',
      B: 'Langsung menggugurkannya seorang diri tanpa berkoordinasi dengan panitia lain.',
      C: 'Mengabaikan unggahan media sosialnya karena penilaian cukup melihat kelengkapan berkas ijazah dan administrasi saja.',
      D: 'Membawa temuan itu ke rapat tim penilai untuk diverifikasi sesuai aturan seleksi.',
      E: 'Membagikan profil pelamar tersebut ke grup umum kantor sebagai peringatan.'
    },
    answer: 'D',
    scores: { A: 2, B: 4, C: 1, D: 5, E: 3 },
    explanation:
      'Temuan jejak digital ujaran kebencian harus diproses lewat verifikasi bersama tim panitia sesuai aturan seleksi. Menggugurkan sepihak (B) menyalahi prosedur tim, sedangkan menyebarkan profilnya ke grup umum (E) melanggar privasi.',
    tip: 'Dalam tim seleksi, jangan memutus sepihak. Bawa bukti temuan ke rapat tim penilai agar keputusannya resmi dan bisa dipertanggungjawabkan.'
  },
  {
    id: 44,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Remaja di sekitar rumah Anda banyak menonton potongan video ceramah ekstrem yang dipotong di luar konteks, sehingga mudah menyalahkan kelompok lain. Kontribusi apa yang bisa Anda lakukan?',
    options: {
      A: 'Meminta orang tua menyita ponsel anak-anak muda tersebut agar tidak lagi membuka internet.',
      B: 'Membiarkannya saja karena pengawasan tontonan remaja sepenuhnya merupakan tanggung jawab keluarga masing-masing.',
      C: 'Mengusulkan kepada pengurus lingkungan agar melarang seluruh kegiatan keagamaan remaja demi mencegah munculnya paham ekstrem.',
      D: 'Cukup menasihati anak sendiri di rumah tanpa ikut campur urusan lingkungan sekitar.',
      E: 'Mengajak karang taruna mengadakan diskusi kebangsaan dan literasi digital agar remaja lebih kritis memilah konten.'
    },
    answer: 'E',
    scores: { A: 2, B: 3, C: 1, D: 4, E: 5 },
    explanation:
      'Melarang total atau menyita gawai tidak membekali remaja menghadapi arus informasi. Menggandeng karang taruna untuk melatih literasi digital dan diskusi moderat membuat mereka mampu menyaring potongan video menyesatkan.',
    tip: 'Untuk membentengi anak muda dari konten ekstrem, pilih pendekatan literasi digital dan diskusi bersama komunitas lokal seperti karang taruna.'
  },
  {
    id: 45,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Sebuah organisasi yang sudah resmi dilarang pemerintah karena bertentangan dengan Pancasila kembali menggalang dana di dekat kantor Anda dengan berkedok bantuan sosial. Bagaimana sikap Anda?',
    options: {
      A: 'Tetap menyumbang sedikit uang karena tujuannya terdengar baik untuk kemanusiaan.',
      B: 'Menolak menyumbang, mengarahkan rekan ke lembaga donasi resmi, dan melapor ke pihak berwenang.',
      C: 'Menolak menyumbang lalu langsung pergi tanpa memberi tahu siapa pun.',
      D: 'Meminta para penggalang dana itu pindah mencari sumbangan di tempat lain yang letaknya jauh dari gedung kantor Anda.',
      E: 'Membiarkan rekan lain menyumbang karena itu hak pribadi masing-masing.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 4, D: 3, E: 2 },
    explanation:
      'Penggalangan dana organisasi terlarang sering memakai kedok sosial. Selain menolak, Anda perlu mengingatkan rekan agar berdonasi lewat lembaga resmi dan melaporkannya ke pihak berwenang.',
    tip: 'Bila menemui galang dana dari organisasi terlarang, tolak, arahkan rekan ke lembaga resmi, lalu laporkan ke aparat.'
  }
];
