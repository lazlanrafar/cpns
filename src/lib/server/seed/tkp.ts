import type { QuestionSeed } from '../../types';

export const TKP_QUESTIONS: QuestionSeed[] = [
  // === PELAYANAN PUBLIK (1 - 8) ===
  {
    id: 1,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Anda bertugas di loket pelayanan kependudukan. Menjelang jam istirahat siang, antrean masih tersisa tiga warga lansia yang datang dari desa terpencil. Rekan kerja Anda mengajak segera menutup loket tepat waktu sesuai jadwal istirahat. Sikap Anda adalah...',
    options: {
      A: 'Menutup loket tepat waktu karena hak istirahat pegawai diatur dalam ketentuan kantor.',
      B: 'Meminta warga lansia tersebut kembali setelah jam istirahat dan memberi nomor prioritas.',
      C: 'Menyelesaikan pelayanan ketiga warga lansia tersebut terlebih dahulu dengan ramah sebelum beristirahat.',
      D: 'Melayani satu warga lansia saja agar waktu istirahat Anda tidak banyak berkurang.',
      E: 'Mengalihkan ketiga warga lansia tersebut ke loket lain agar Anda tetap bisa beristirahat.'
    },
    answer: 'C',
    scores: { A: 1, B: 4, C: 5, D: 2, E: 3 },
    explanation:
      'Pelayanan Publik menilai empati, orientasi solusi, dan kepekaan terhadap kelompok rentan (lansia). Menyelesaikan pelayanan tiga warga lansia dari jauh sebelum istirahat menunjukkan dedikasi pelayanan prima tanpa melanggar SOP.',
    tip: 'Trik Viracun/Sang Tutor: Pada dilema jam istirahat vs warga rentan (lansia/ibu hamil/disabilitas), pilih opsi menuntaskan layanan dengan ramah.'
  },
  {
    id: 2,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang pemohon layanan marah-marah di depan ruang pelayanan karena berkas pengajuannya ditolak akibat kurang satu dokumen persyaratan. Ia menuduh petugas sengaja mempersulit masyarakat. Tindakan yang paling tepat Anda lakukan adalah...',
    options: {
      A: 'Mendengarkan keluhannya dengan tenang, meminta maaf atas ketidaknyamanannya, lalu menjelaskan syarat yang kurang serta cara tercepat melengkapinya.',
      B: 'Menjelaskan dengan nada tegas bahwa kesalahan ada pada pemohon yang tidak membaca pengumuman.',
      C: 'Meminta petugas keamanan segera mengeluarkan pemohon agar tidak mengganggu antrean lain.',
      D: 'Memproses saja berkasnya meskipun kurang lengkap agar keributan segera mereda.',
      E: 'Mempersilakannya menunggu di ruang lain sampai emosinya reda baru kemudian dilayani.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 2, D: 3, E: 4 },
    explanation:
      'Menghadapi komplain masyarakat menuntut ketenangan, empati, kepatuhan SOP, dan solusi nyata. Opsi A meredam emosi tanpa melanggar syarat administratif, sedangkan opsi D melanggar SOP.',
    tip: 'Kata kunci Pelayanan Publik: Tenang + Minta maaf + Solusi cepat + Tetap taat SOP.'
  },
  {
    id: 3,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Kantor Anda baru menerapkan sistem antrean daring melalui layar sentuh. Seorang warga penyandang disabilitas tunanetra datang tanpa mengetahui aturan baru tersebut dan kebingungan saat harus mendaftar. Langkah Anda adalah...',
    options: {
      A: 'Menyarankannya datang kembali esok hari bersama anggota keluarga yang bisa membantu.',
      B: 'Menjelaskan langkah-langkah pendaftaran secara lisan dari meja informasi.',
      C: 'Meminta warga lain yang sedang mengantre untuk membantunya mendaftar di mesin antrean.',
      D: 'Membantu mendaftarkannya secara langsung ke sistem serta memandunya menuju loket prioritas dengan sopan.',
      E: 'Mencatat keluhannya ke kotak saran agar kantor memperbaiki fasilitas di masa depan.'
    },
    answer: 'D',
    scores: { A: 1, B: 3, C: 4, D: 5, E: 2 },
    explanation:
      'Pelayanan publik inklusif mewajibkan ASN proaktif mendampingi kelompok disabilitas secara langsung agar hak layanan mereka terpenuhi setara.',
    tip: 'Tindakan langsung yang solutif untuk kelompok rentan selalu mengalahkan opsi pasif atau melemparkan ke orang lain.'
  },
  {
    id: 4,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Saat Anda sedang melayani warga di loket, seorang kerabat dekat menelepon dan meminta agar berkas izin usahanya didahulukan tanpa perlu mengikuti antrean reguler. Sikap Anda adalah...',
    options: {
      A: 'Menyetujui permintaannya secara diam-diam agar hubungan kekeluargaan tetap terjaga.',
      B: 'Memintanya datang saat loket sudah sepi agar tidak terlihat oleh warga lain.',
      C: 'Mengalihkan berkasnya kepada rekan kerja lain supaya Anda tidak merasa bersalah.',
      D: 'Menolak secara keras dan memutus komunikasi dengannya karena telah melanggar aturan.',
      E: 'Menolak dengan sopan dan menjelaskan bahwa semua pemohon harus mengikuti antrean yang sama sesuai aturan pelayanan.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
    explanation:
      'Asas keadilan dan non-diskriminasi wajib dijaga tanpa mengorbankan etika komunikasi. Opsi E menolak nepotisme secara santun dan edukatif.',
    tip: 'Beda poin 5 vs poin 4: Tolak tegas + santun/edukatif (5) vs tolak keras/emosional (4).'
  },
  {
    id: 5,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Banyak masyarakat mengeluhkan lamanya waktu verifikasi dokumen di unit kerja Anda karena alur birokrasi masih harus melalui tiga meja secara manual. Sebagai staf pelayanan, langkah konstruktif yang Anda ambil adalah...',
    options: {
      A: 'Mengikuti alur yang sudah ada karena perubahan prosedur bukan wewenang staf pelaksana.',
      B: 'Mengumpulkan data titik hambatan waktu layanan dan mengusulkan penyederhanaan alur kepada atasan dalam rapat evaluasi.',
      C: 'Memangkas sendiri tahap verifikasi kedua agar warga merasa pelayanan menjadi lebih cepat.',
      D: 'Menyarankan masyarakat agar lebih bersabar karena jumlah pegawai memang terbatas.',
      E: 'Mengeluhkan lambatnya birokrasi tersebut di media sosial agar segera mendapat perhatian pimpinan.'
    },
    answer: 'B',
    scores: { A: 3, B: 5, C: 2, D: 4, E: 1 },
    explanation:
      'ASN inovatif tidak pasrah terhadap bottleneck, tetapi juga tidak melanggar SOP secara sepihak. Mengumpulkan data hambatan dan mengusulkan perbaikan resmi ke atasan (B) adalah langkah paling tepat.',
    tip: 'Jangan pernah ubah SOP sepihak (poin rendah) dan jangan curhat instansi di medsos (poin 1).'
  },
  {
    id: 6,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang warga mendatangi unit Anda untuk menanyakan status layanan yang sebenarnya menjadi kewenangan dinas lain di gedung sebelah. Warga tersebut terlihat kelelahan karena sudah salah alamat dua kali. Anda akan...',
    options: {
      A: 'Memberi tahu singkat bahwa ini bukan kewenangan instansi Anda.',
      B: 'Memintanya mencari informasi melalui situs resmi pemerintah daerah.',
      C: 'Menjelaskan dengan ramah instansi yang tepat, menunjukkan arah gedungnya secara jelas, serta membantu memastikan kontak layanan di sana.',
      D: 'Menyuruh petugas keamanan mengantarnya tanpa menjelaskan duduk perkaranya.',
      E: 'Menerima berkasnya terlebih dahulu lalu menumpuknya di meja sampai ada waktu luang.'
    },
    answer: 'C',
    scores: { A: 2, B: 3, C: 5, D: 4, E: 1 },
    explanation:
      'Prinsip pelayanan ramah ("no wrong door"): walau bukan kewenangan langsung, ASN tetap membantu mengarahkan secara jelas dan akurat agar warga tidak kembali bingung.',
    tip: 'Cari opsi yang paling konkret meringankan beban warga tanpa mengambil alih kewenangan secara ilegal.'
  },
  {
    id: 7,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Setelah Anda membantu menyelesaikan pengurusan dokumen seorang pengusaha dengan cepat dan tepat waktu, ia menyelipkan amplop berisi uang sebagai ucapan terima kasih di atas meja Anda. Reaksi Anda adalah...',
    options: {
      A: 'Menolaknya dengan halus dan menjelaskan bahwa seluruh pelayanan publik bebas pungutan di luar ketentuan resmi.',
      B: 'Menerimanya karena Anda tidak pernah meminta dan itu merupakan bentuk keikhlasan warga.',
      C: 'Menerimanya lalu membagikannya kepada rekan satu ruangan agar adil.',
      D: 'Memintanya meletakkan uang tersebut di kotak amal masjid kantor saja.',
      E: 'Menolak dengan nada marah di depan pengunjung lain agar ia merasa jera.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 2, D: 3, E: 4 },
    explanation:
      'Pelayanan publik bebas gratifikasi mutlak diterapkan. Menolak halus sambil menjelaskan standar pelayanan tanpa pungutan menjaga integritas dan keramahan instansi.',
    tip: 'Segala bentuk menerima uang/hadiah dari penerima layanan — termasuk untuk kas/amal — tetap gratifikasi terlarang!'
  },
  {
    id: 8,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Survei kepuasan masyarakat triwulan terakhir di unit Anda mengalami penurunan pada indikator kejelasan informasi persyaratan. Sebagai bagian dari tim pelayanan, respons Anda adalah...',
    options: {
      A: 'Menganggap hasil survei kurang objektif karena hanya diisi sebagian kecil pengunjung.',
      B: 'Menunggu instruksi tertulis dari kepala dinas sebelum melakukan pembenahan apa pun.',
      C: 'Menyampaikan kepada warga saat mendaftar agar lebih teliti membaca papan pengumuman lama.',
      D: 'Menjadikan hasil survei sebagai bahan evaluasi dan berinisiatif menyusun infografis persyaratan yang mudah dipahami untuk dipasang di loket serta kanal daring.',
      E: 'Meminta tim humas saja yang bertanggung jawab karena pembuatan informasi adalah tugas mereka.'
    },
    answer: 'D',
    scores: { A: 1, B: 3, C: 4, D: 5, E: 2 },
    explanation:
      'Keterbukaan terhadap umpan balik publik diikuti inisiatif konkret memperbaiki media informasi (D) menunjukkan orientasi perbaikan berkelanjutan.',
    tip: 'Pilih respons yang menerima evaluasi + berinisiatif memberi solusi visual/terukur.'
  },

  // === JEJARING KERJA (9 - 15) ===
  {
    id: 9,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda ditunjuk menjadi anggota tim lintas bidang untuk menyelenggarakan program digitalisasi arsip daerah. Pada rapat perdana, dua anggota dari bidang berbeda saling berdebat keras mempertahankan kepentingan unit masing-masing. Sikap Anda adalah...',
    options: {
      A: 'Diam saja agar tidak ikut terseret dalam konflik antarbidang.',
      B: 'Memihak anggota yang idenya paling menguntungkan unit kerja Anda.',
      C: 'Mengusulkan agar rapat dibubarkan sementara sampai keduanya bisa saling mengalah.',
      D: 'Melaporkan kedua anggota tersebut kepada pimpinan agar segera diganti dari tim.',
      E: 'Menengahi dengan merangkum titik temu kedua pandangan dan mengarahkan diskusi kembali pada tujuan bersama tim.'
    },
    answer: 'E',
    scores: { A: 2, B: 1, C: 4, D: 3, E: 5 },
    explanation:
      'Jejaring Kerja menuntut kemampuan membangun sinergi, menjembatani perbedaan, dan menyatukan ego sektoral menuju tujuan organisasi.',
    tip: 'Kata kunci Jejaring Kerja: Sinergi, titik temu, kolaborasi, tujuan bersama.'
  },
  {
    id: 10,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Rekan satu tim Anda mengalami kesulitan menyelesaikan bagian analisis data karena sedang menghadapi musibah keluarga, padahal tenggat laporan tinggal dua hari lagi. Tindakan Anda adalah...',
    options: {
      A: 'Tetap fokus pada bagian tugas sendiri karena setiap anggota sudah memiliki porsi masing-masing.',
      B: 'Menawarkan bantuan untuk membagi sebagian pekerjaannya serta berkoordinasi dengan ketua tim agar tenggat tetap tercapai.',
      C: 'Melaporkan langsung ke pimpinan bahwa rekan tersebut menghambat kinerja tim.',
      D: 'Mengerjakan seluruh tugasnya tanpa memberi tahu siapa pun agar Anda dinilai paling berjasa.',
      E: 'Memberinya dukungan moral saja tanpa ikut campur pada pekerjaannya.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 3, E: 4 },
    explanation:
      'Kolaborasi yang sehat menggabungkan empati nyata terhadap rekan tim dengan koordinasi transparan bersama ketua tim agar output terjaga.',
    tip: 'Membantu rekan + koordinasi ketua tim (5) lebih baik daripada mengambil alih diam-diam (3).'
  },
  {
    id: 11,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda baru saja dimutasi ke kantor cabang di daerah lain dengan budaya komunikasi tim yang berbeda dari kantor lama Anda. Untuk membangun hubungan kerja yang efektif, langkah pertama yang Anda lakukan adalah...',
    options: {
      A: 'Proaktif memperkenalkan diri, mempelajari pola kerja tim baru, serta membangun komunikasi terbuka dengan rekan dan atasan.',
      B: 'Menunggu rekan-rekan baru menyapa dan mengajak kerja sama terlebih dahulu.',
      C: 'Mempertahankan gaya kerja dari kantor lama karena sudah terbukti berhasil.',
      D: 'Hanya bergaul dekat dengan rekan yang memiliki latar belakang daerah sama dengan Anda.',
      E: 'Fokus bekerja sendiri di meja agar tidak melakukan kesalahan sosial di awal penempatan.'
    },
    answer: 'A',
    scores: { A: 5, B: 3, C: 2, D: 1, E: 4 },
    explanation:
      'Adaptabilitas dan inisiatif menjalin relasi profesional lintas latar belakang menjadi fondasi keberhasilan jejaring kerja di tempat baru.',
    tip: 'Dalam situasi mutasi/lingkungan baru, selalu pilih opsi PROAKTIF beradaptasi dan membuka komunikasi.'
  },
  {
    id: 12,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Instansi Anda menjalin kerja sama penyelenggaraan pelatihan UMKM dengan sebuah komunitas lokal dan universitas. Anda diminta menjadi narahubung (PIC). Agar kolaborasi berjalan optimal, Anda akan...',
    options: {
      A: 'Menyerahkan seluruh teknis acara kepada pihak universitas karena mereka lebih berpengalaman.',
      B: 'Memastikan instansi Anda memegang seluruh keputusan agar tidak ada perbedaan pendapat.',
      C: 'Membuat forum koordinasi rutin, menyepakati pembagian peran yang jelas, dan menjaga komunikasi dua arah dengan seluruh mitra.',
      D: 'Berkomunikasi dengan mitra hanya ketika menjelang hari pelaksanaan acara.',
      E: 'Meminta setiap mitra bekerja masing-masing sesuai anggaran tanpa perlu rapat gabungan.'
    },
    answer: 'C',
    scores: { A: 3, B: 2, C: 5, D: 4, E: 1 },
    explanation:
      'Kemitraan multipihak membutuhkan kejelasan peran, koordinasi berkala, dan komunikasi setara dua arah agar sinergi tercapai.',
    tip: 'Hindari dominasi sepihak maupun lepas tangan total; pilih koordinasi rutin & pembagian peran.'
  },
  {
    id: 13,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dalam sebuah forum rapat teknis antarinstansi, gagasan yang Anda sampaikan dikritik cukup tajam oleh perwakilan instansi mitra karena dianggap belum realistis di lapangan. Sikap Anda adalah...',
    options: {
      A: 'Mempertahankan gagasan tersebut sekuat tenaga demi menjaga nama baik instansi Anda.',
      B: 'Menarik diri dari diskusi selanjutnya karena merasa pendapat Anda tidak dihargai.',
      C: 'Membalas mengkritik kelemahan program milik instansi mitra tersebut.',
      D: 'Menerima kritik tersebut dengan lapang dada, menanyakan kendala lapangan secara rinci, lalu menyempurnakan gagasan bersama.',
      E: 'Langsung mencabut seluruh usulan tanpa mencoba berdiskusi lebih lanjut.'
    },
    answer: 'D',
    scores: { A: 2, B: 3, C: 1, D: 5, E: 4 },
    explanation:
      'Keterbukaan menerima masukan mitra dan menjadikannya bahan penyempurnaan bersama menunjukkan kedewasaan kolaborasi lintas instansi.',
    tip: 'Saat dikritik di forum: dengarkan, gali data/kendala, perbaiki bersama.'
  },
  {
    id: 14,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda memiliki kenalan lama di instansi lain yang ahli dalam pengelolaan sistem informasi. Unit Anda saat ini kesulitan menyusun arsitektur data. Langkah yang paling tepat adalah...',
    options: {
      A: 'Meminta kenalan tersebut membantu secara informal lalu memberinya imbalan pribadi.',
      B: 'Mengerjakan seadanya dengan kemampuan internal agar tidak terlihat lemah di mata instansi lain.',
      C: 'Menyalin diam-diam dokumen milik instansi kenalan Anda sebagai referensi.',
      D: 'Berharap pimpinan tahu sendiri siapa ahli yang tepat tanpa Anda perlu memberi masukan.',
      E: 'Mengusulkan kepada pimpinan untuk mengadakan studi tiru atau kolaborasi resmi dengan instansi kenalan tersebut.'
    },
    answer: 'E',
    scores: { A: 3, B: 4, C: 1, D: 2, E: 5 },
    explanation:
      'Memanfaatkan relasi profesional melalui mekanisme kelembagaan resmi (studi tiru/kolaborasi formal) memberi dampak optimal dan akuntabel.',
    tip: 'Jejaring pribadi dimanfaatkan lewat jalur kolaborasi RESMI instansi, bukan jalur informal berbayar.'
  },
  {
    id: 15,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Terdapat kesalahpahaman informasi antara tim lapangan dan tim administrasi sehingga laporan kegiatan terlambat dikumpulkan. Sebagai koordinator, tindakan Anda adalah...',
    options: {
      A: 'Mencari tahu tim mana yang paling bersalah agar segera diberi teguran.',
      B: 'Mempertemukan kedua tim untuk meluruskan informasi, menyelesaikan laporan bersama, dan menyepakati alur komunikasi yang lebih rapi.',
      C: 'Meminta tim administrasi menyesuaikan data seadanya agar laporan cepat selesai.',
      D: 'Menyampaikan kepada pimpinan bahwa keterlambatan murni kesalahan tim lapangan.',
      E: 'Menunda pengumpulan laporan sampai kedua tim menyelesaikan masalahnya sendiri.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 3, D: 1, E: 4 },
    explanation:
      'Koordinator efektif menyelesaikan hambatan komunikasi dengan mempertemukan pihak terkait, fokus menuntaskan target, dan memperbaiki sistem koordinasi.',
    tip: 'Fokus pada penyelesaian masalah + perbaikan alur komunikasi, hindari menyalahkan satu pihak.'
  },

  // === SOSIAL BUDAYA (16 - 22) ===
  {
    id: 16,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Anda ditugaskan menyosialisasikan program sanitasi sehat di sebuah desa adat yang masyarakatnya sangat memegang teguh tradisi lokal dan cenderung skeptis terhadap pendatang. Pendekatan terbaik yang Anda pilih adalah...',
    options: {
      A: 'Mendekati tokoh adat dan tokoh masyarakat terlebih dahulu untuk berdialog, menghormati kearifan lokal, dan menyelaraskan pesan program dengan nilai setempat.',
      B: 'Langsung menyampaikan materi sesuai modul pusat karena program tersebut bersifat wajib.',
      C: 'Meminta aparat kepolisian mendampingi sosialisasi agar warga mau hadir dan patuh.',
      D: 'Membagikan brosur saja dari rumah ke rumah agar tidak memicu perdebatan dengan warga.',
      E: 'Mengusulkan kepada atasan agar desa tersebut dikeluarkan dari daftar sasaran program.'
    },
    answer: 'A',
    scores: { A: 5, B: 3, C: 2, D: 4, E: 1 },
    explanation:
      'Kepekaan Sosial Budaya ditunjukkan dengan menghormati struktur adat, berdialog dengan tokoh setempat, dan mengemas program pemerintah selaras dengan kearifan lokal.',
    tip: 'Soal desa adat/masyarakat lokal: kata kuncinya selalu "tokoh adat/masyarakat" + "dialog" + "kearifan lokal".'
  },
  {
    id: 17,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Di ruang kerja Anda yang terdiri atas pegawai dari berbagai suku dan agama, terdapat seorang rekan baru yang memiliki logat bicara keras sehingga sebagian rekan lain merasa kurang nyaman karena mengira ia sedang marah. Sikap Anda adalah...',
    options: {
      A: 'Menjauhi rekan baru tersebut agar tidak terjadi kesalahpahaman dengan Anda.',
      B: 'Meminta rekan baru tersebut segera mengubah logat bicaranya agar sesuai budaya lokal kantor.',
      C: 'Menjembatani pemahaman antarrekan bahwa intonasi bicara adalah bagian dari keragaman budaya, sambil tetap menjalin komunikasi hangat dengan rekan baru tersebut.',
      D: 'Membicarakan kebiasaan rekan baru tersebut bersama rekan lain saat jam makan siang.',
      E: 'Membiarkannya saja karena lama-kelamaan ia pasti sadar sendiri.'
    },
    answer: 'C',
    scores: { A: 2, B: 3, C: 5, D: 1, E: 4 },
    explanation:
      'ASN berperan sebagai perekat bangsa di unit kerja. Membangun pemahaman lintas budaya terhadap perbedaan karakter komunikasi mencegah stereotip dan konflik.',
    tip: 'ASN sebagai perekat: aktif meluruskan stereotip budaya tanpa memaksa asimilasi sepihak.'
  },
  {
    id: 18,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Jadwal rapat evaluasi proyek bertepatan dengan waktu ibadah penting bagi salah satu anggota tim yang berbeda agama dengan mayoritas peserta rapat. Sebagai pemimpin rapat, keputusan Anda adalah...',
    options: {
      A: 'Tetap melaksanakan rapat sesuai jadwal karena keputusan mengikuti kepentingan mayoritas.',
      B: 'Meminta rekan tersebut tidak perlu hadir rapat dan cukup membaca notulennya.',
      C: 'Meminta rekan tersebut menunda ibadahnya demi profesionalitas pekerjaan.',
      D: 'Menyesuaikan jadwal rapat atau memberikan jeda waktu khusus agar rekan tersebut tetap dapat menjalankan ibadah sekaligus berkontribusi dalam rapat.',
      E: 'Membatalkan rapat tanpa menentukan jadwal pengganti yang jelas.'
    },
    answer: 'D',
    scores: { A: 2, B: 4, C: 1, D: 5, E: 3 },
    explanation:
      'Toleransi inklusif tidak menyingkirkan minoritas dari rapat, melainkan menyesuaikan waktu atau memberi jeda sehingga hak ibadah dan hak partisipasi kerja sama-sama terpenuhi.',
    tip: 'Beda poin 5 (akomodasi jadwal agar tetap ikut rapat) vs poin 4 (izinkan tidak hadir cukup baca notulen).'
  },
  {
    id: 19,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Saat jamuan makan bersama dalam kunjungan kerja ke daerah lain, tuan rumah menyajikan makanan khas daerah yang tidak biasa Anda konsumsi dan aromanya cukup tajam, namun halal serta aman bagi Anda. Sikap Anda adalah...',
    options: {
      A: 'Menolak secara terang-terangan di depan tuan rumah karena tidak sesuai selera Anda.',
      B: 'Pura-pura menerima makanan di piring lalu membuangnya saat tidak ada yang melihat.',
      C: 'Meminta tuan rumah memesankan makanan cepat saji dari luar untuk Anda.',
      D: 'Tidak menyentuh hidangan sama sekali dan hanya minum air putih sepanjang acara.',
      E: 'Mencicipinya secukupnya dengan penuh penghargaan sebagai bentuk menghormati budaya tuan rumah.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
    explanation:
      'Menghargai jamuan lokal selama halal dan tidak membahayakan kesehatan menunjukkan empati serta kemampuan adaptasi sosial budaya.',
    tip: 'Selama halal dan aman, menghargai jamuan lokal dengan mencicipi secukupnya selalu bernilai 5.'
  },
  {
    id: 20,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Sebuah berita mengenai perselisihan antarwarga yang menyerempet isu SARA ramai dibahas di grup pesan tidak resmi kantor Anda. Beberapa rekan mulai mengirim komentar yang memojokkan kelompok tertentu. Tindakan Anda adalah...',
    options: {
      A: 'Ikut berkomentar sesuai sudut pandang kelompok yang Anda anggap benar.',
      B: 'Mengingatkan rekan-rekan dengan santun untuk menahan diri, tidak menyebarkan sentimen SARA, dan menjaga kerukunan bersama.',
      C: 'Keluar dari grup pesan kantor tanpa memberi penjelasan apa pun.',
      D: 'Diam saja dan membaca seluruh perdebatan tanpa bereaksi.',
      E: 'Meneruskan tangkapan layar percakapan tersebut ke media sosial pribadi.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 3, D: 4, E: 2 },
    explanation:
      'Di situasi konflik SARA, sikap aktif menenangkan dan mengingatkan pentingnya persatuan secara santun lebih bernilai daripada pasif atau meninggalkan grup.',
    tip: 'Jangan pasif saat isu SARA muncul: hadir sebagai penyejuk secara santun.'
  },
  {
    id: 21,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Di lingkungan tempat tinggal Anda, warga sedang bergotong royong membersihkan saluran air menjelang musim hujan. Anda baru saja pulang dari dinas luar kota dan merasa cukup lelah. Sikap Anda adalah...',
    options: {
      A: 'Ikut bergabung membantu sesuai kemampuan fisik saat itu sambil menyapa tetangga, atau berpartisipasi menyediakan konsumsi bila benar-benar tidak memungkinkan kerja berat.',
      B: 'Langsung beristirahat di dalam rumah karena Anda sudah lelah bekerja untuk negara.',
      C: 'Memberikan uang kepada ketua RT agar nama Anda tetap dicatat hadir tanpa perlu keluar rumah.',
      D: 'Menutup tirai rumah agar warga mengira Anda belum pulang dari luar kota.',
      E: 'Menyampaikan protes karena jadwal kerja bakti tidak disesuaikan dengan waktu luang Anda.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 4, D: 3, E: 1 },
    explanation:
      'Keterlibatan sosial dan gotong royong tetap diupayakan secara proporsional. Hadir menyapa dan berkontribusi sesuai kemampuan membangun kohesi warga.',
    tip: 'Berpartisipasi aktif sesuai kemampuan selalu lebih tinggi poinnya daripada sekadar menitip uang.'
  },
  {
    id: 22,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Ketika Anda memimpin tim penyuluhan di wilayah perbatasan, sebagian warga lebih fasih menggunakan bahasa daerah dibandingkan bahasa Indonesia. Cara komunikasi yang paling efektif Anda lakukan adalah...',
    options: {
      A: 'Tetap menyampaikan materi dengan istilah teknis bahasa Indonesia sesuai standar laporan.',
      B: 'Meminta warga yang tidak paham bahasa Indonesia untuk belajar terlebih dahulu sebelum ikut penyuluhan.',
      C: 'Melibatkan tokoh atau kader lokal sebagai penerjemah pendamping serta menggunakan alat peraga visual yang mudah dipahami.',
      D: 'Mempercepat penyampaian materi agar acara cepat selesai.',
      E: 'Membagikan salinan presentasi tercetak kepada warga tanpa penjelasan lisan.'
    },
    answer: 'C',
    scores: { A: 3, B: 1, C: 5, D: 2, E: 4 },
    explanation:
      'Empati sosial budaya dalam pelayanan di wilayah 3T/perbatasan menuntut penyesuaian media visual dan pelibatan kader lokal agar masyarakat benar-benar memahami program.',
    tip: 'Solusi hambatan bahasa di lapangan: kader lokal/penerjemah + alat peraga visual.'
  },

  // === TEKNOLOGI INFORMASI DAN KOMUNIKASI (23 - 29) ===
  {
    id: 23,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Instansi Anda meluncurkan aplikasi pelaporan kinerja berbasis cloud yang wajib digunakan seluruh pegawai mulai bulan depan. Beberapa pegawai senior merasa kesulitan mengoperasikannya. Sebagai pegawai yang melek teknologi, sikap Anda adalah...',
    options: {
      A: 'Fokus mempelajari aplikasi untuk kepentingan sendiri agar nilai kinerja Anda tinggi.',
      B: 'Mengusulkan kepada pimpinan agar pegawai senior tetap diperbolehkan melapor secara manual.',
      C: 'Mengerjakan seluruh laporan milik pegawai senior di akun mereka agar cepat selesai.',
      D: 'Mempelajari fitur aplikasi hingga mahir, lalu berinisiatif membuat panduan ringkas dan membantu mendampingi rekan senior saat waktu senggang.',
      E: 'Menunggu tim TI kantor mengadakan pelatihan resmi untuk semua pegawai.'
    },
    answer: 'D',
    scores: { A: 3, B: 2, C: 1, D: 5, E: 4 },
    explanation:
      'Aspek TIK menilai adaptasi teknologi, berbagi pengetahuan (memberdayakan), dan keamanan akun. Opsi C bernilai 1 karena mengakses/mengerjakan akun pegawai lain melanggar keamanan informasi.',
    tip: 'Waspada jebakan TIK! Membantu mendampingi/melatih = poin 5; mengambil alih akun orang lain = poin 1.'
  },
  {
    id: 24,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Anda menerima surel (email) yang mengatasnamakan admin sistem kepegawaian, berisi tautan untuk memperbarui kata sandi dalam waktu 2 jam dengan ancaman akun akan diblokir. Alamat pengirim terlihat sedikit berbeda dari domain resmi instansi. Langkah Anda adalah...',
    options: {
      A: 'Segera mengklik tautan dan mengganti kata sandi agar akun tidak terblokir.',
      B: 'Mengabaikan surel tersebut tanpa memberi tahu siapa pun.',
      C: 'Meneruskan surel tersebut ke grup kantor untuk menanyakan apakah rekan lain sudah mengkliknya.',
      D: 'Membalas surel pengirim untuk menanyakan kebenaran informasi tersebut.',
      E: 'Tidak mengklik tautan, memverifikasi ke tim TI resmi instansi, dan melaporkan indikasi phishing tersebut agar rekan lain dapat diperingatkan.'
    },
    answer: 'E',
    scores: { A: 1, B: 4, C: 2, D: 3, E: 5 },
    explanation:
      'Keamanan siber (cybersecurity awareness) menjadi sorotan SKD terbaru. Tidak mengklik tautan mencurigakan, verifikasi ke kanal resmi, dan melapor ke tim TI melindungi seluruh instansi.',
    tip: 'Kunci soal phishing/keamanan siber: Jangan klik + Verifikasi resmi + Lapor tim TI.'
  },
  {
    id: 25,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Di unit kerja Anda, pengolahan data bulanan masih dilakukan dengan menyalin data secara manual dari puluhan berkas terpisah sehingga sering terjadi kesalahan ketik dan memakan waktu tiga hari. Inisiatif berbasis TIK yang paling tepat Anda lakukan adalah...',
    options: {
      A: 'Tetap bekerja manual karena metode tersebut sudah digunakan bertahun-tahun tanpa protes.',
      B: 'Membuat template otomatis berbasis rumus/skrip sederhana pada perangkat lunak resmi kantor dan mengusulkan penerapannya setelah diuji bersama atasan.',
      C: 'Mengunggah seluruh data mentah instansi ke layanan AI publik gratis di internet agar langsung dirangkum.',
      D: 'Meminta penambahan tenaga honorer khusus untuk membantu mengetik ulang data.',
      E: 'Mengurangi sebagian data yang diolah agar pekerjaan lebih cepat selesai.'
    },
    answer: 'B',
    scores: { A: 3, B: 5, C: 1, D: 4, E: 2 },
    explanation:
      'Inovasi TIK harus efisien sekaligus aman secara tata kelola data. Mengunggah data mentah instansi ke layanan publik gratis (C) berisiko tinggi membocorkan data rahasia negara.',
    tip: 'Inovasi digital WAJIB pakai perangkat resmi/aman dan hindari unggah data internal ke platform publik tak terverifikasi.'
  },
  {
    id: 26,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Saat melaksanakan rapat koordinasi daring yang penting, koneksi internet kantor mendadak terganggu sehingga suara Anda putus-putus padahal Anda sedang memaparkan laporan utama. Tindakan cepat Anda adalah...',
    options: {
      A: 'Segera beralih ke jaringan cadangan (tethering), menonaktifkan kamera sementara demi stabilitas audio, dan membagikan berkas paparan di kolom obrolan.',
      B: 'Langsung keluar dari rapat dan menunggu hingga koneksi kantor normal kembali.',
      C: 'Tetap berbicara terus meskipun peserta lain tidak dapat mendengar penjelasan Anda.',
      D: 'Meminta rapat dibatalkan dan dijadwalkan ulang minggu depan.',
      E: 'Menyalahkan penyedia layanan internet di forum rapat agar peserta memaklumi.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 3, D: 4, E: 1 },
    explanation:
      'Ketangkasan troubleshooting teknis (pakai koneksi cadangan, matikan video untuk hemat bandwidth, kirim file ke chat) memastikan rapat tetap produktif.',
    tip: 'Pilih solusi teknis paling praktis yang langsung memulihkan kelancaran kerja.'
  },
  {
    id: 27,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Seorang rekan kerja meminta Anda mengirimkan berkas berisi data pribadi penerima bantuan sosial melalui aplikasi pesan singkat pribadi karena ia ingin mengerjakannya dari rumah. Sikap Anda adalah...',
    options: {
      A: 'Langsung mengirimkannya agar pekerjaan rekan Anda cepat selesai.',
      B: 'Mengirimkannya dengan syarat ia berjanji menghapus berkas setelah selesai.',
      C: 'Menolak pengiriman lewat jalur pribadi, lalu mengarahkan akses berkas melalui sistem/portal resmi kantor yang terenkripsi sesuai kebijakan perlindungan data.',
      D: 'Menolak tanpa memberikan alternatif akses apa pun sehingga pekerjaan terhenti.',
      E: 'Mengirimkan sebagian data saja agar risikonya lebih kecil.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 4, E: 3 },
    explanation:
      'Perlindungan Data Pribadi (UU PDP) melarang pertukaran data sensitif warga melalui jalur tidak aman. Opsi C tegas menjaga privasi sekaligus memberi alternatif akses resmi.',
    tip: 'Jaga keamanan data + beri alternatif jalur resmi = poin 5.'
  },
  {
    id: 28,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Atasan meminta Anda memanfaatkan perangkat lunak analisis data baru yang belum pernah Anda gunakan sebelumnya untuk menyusun dashboard pimpinan dalam waktu satu minggu. Respons Anda adalah...',
    options: {
      A: 'Menolak tugas tersebut karena Anda tidak memiliki latar belakang pendidikan teknologi informasi.',
      B: 'Tetap membuat laporan menggunakan format tabel lama saja karena lebih familier.',
      C: 'Meminta bantuan pihak luar secara diam-diam untuk mengerjakannya dengan biaya pribadi.',
      D: 'Menerima tantangan tersebut, segera belajar mandiri dari dokumentasi resmi/tutorial terpercaya, serta berdiskusi dengan tim TI jika menemui kendala.',
      E: 'Menunggu instansi membiayai kursus formal terlebih dahulu baru mau mengerjakannya.'
    },
    answer: 'D',
    scores: { A: 1, B: 3, C: 2, D: 5, E: 4 },
    explanation:
      'Penguasaan TIK ASN membutuhkan growth mindset: siap mempelajari perangkat baru secara mandiri dan berkolaborasi dengan tim internal.',
    tip: 'Selalu pilih sikap antusias belajar teknologi baru + kolaborasi internal.'
  },
  {
    id: 29,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Ketika mengelola akun media sosial resmi instansi, Anda mendapati sebuah komentar warganet yang menyebarkan informasi keliru tentang jadwal layanan instansi dan mulai dipercaya banyak pengguna lain. Langkah Anda adalah...',
    options: {
      A: 'Menghapus komentar tersebut dan langsung memblokir akun warganet itu.',
      B: 'Membiarkannya saja karena masyarakat seharusnya mencari tahu dari situs web resmi.',
      C: 'Membalas dengan nada menyindir agar warganet lebih teliti membaca.',
      D: 'Menonaktifkan kolom komentar pada seluruh unggahan media sosial instansi.',
      E: 'Membalas komentar secara santun dengan informasi resmi yang akurat, lalu menyematkan (pin) pengumuman jadwal resmi agar mudah dibaca publik.'
    },
    answer: 'E',
    scores: { A: 2, B: 3, C: 1, D: 4, E: 5 },
    explanation:
      'Komunikasi publik digital yang transparan mengklarifikasi informasi keliru secara santun dan mudah diakses, bukan membungkam atau menyindir warga.',
    tip: 'Klarifikasi santun + informasi resmi + mudah diakses publik = poin 5.'
  },

  // === PROFESIONALISME (30 - 37) ===
  {
    id: 30,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda sedang menyusun laporan keuangan akhir bulan yang tenggatnya pukul 16.00. Tiba-tiba pada pukul 14.00 atasan memberi tugas tambahan mendadak yang sama-sama mendesak untuk rapat pimpinan besok pagi. Sikap Anda adalah...',
    options: {
      A: 'Menolak tugas tambahan karena jadwal Anda sudah penuh.',
      B: 'Menyampaikan kondisi beban kerja secara objektif kepada atasan untuk menyepakati skala prioritas, lalu mengatur waktu agar kedua tugas selesai tuntas dengan kualitas baik.',
      C: 'Menghentikan laporan keuangan dan langsung mengerjakan tugas baru tanpa memberi tahu atasan.',
      D: 'Mengerjakan keduanya secara tergesa-gesa meskipun akurasi data menjadi berkurang.',
      E: 'Melimpahkan laporan keuangan Anda kepada pegawai magang tanpa pengawasan.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 3, D: 4, E: 1 },
    explanation:
      'Profesionalisme terlihat dari kemampuan manajemen prioritas, komunikasi objektif dengan atasan, dan komitmen menyelesaikan kedua tugas tanpa mengorbankan akurasi.',
    tip: 'Bentrok dua deadline mendesak? Komunikasikan skala prioritas ke atasan + tuntaskan dengan berkualitas.'
  },
  {
    id: 31,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda menemukan kesalahan perhitungan cukup besar pada dokumen laporan yang sudah terlanjur Anda kirim ke pimpinan satu jam lalu, sementara pimpinan belum membacanya. Tindakan Anda adalah...',
    options: {
      A: 'Segera mengakui kekeliruan secara jujur kepada pimpinan, menarik atau merevisi dokumen dengan perhitungan benar, dan mengecek ulang agar tidak terulang.',
      B: 'Berharap pimpinan tidak menyadari kesalahan tersebut karena angkanya cukup rumit.',
      C: 'Menunggu sampai pimpinan menegur, baru kemudian memperbaiki datanya.',
      D: 'Mengatakan kepada pimpinan bahwa data keliru tersebut berasal dari rekan kerja lain.',
      E: 'Mengganti berkas secara diam-diam tanpa memberi tahu pimpinan adanya revisi.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 3, D: 1, E: 4 },
    explanation:
      'Akuntabilitas dan integritas profesional dibuktikan dengan berani mengakui kesalahan secara proaktif, segera merevisi data, dan memastikan mitigasi ke depan.',
    tip: 'Salah kerja? Akui jujur + segera perbaiki + evaluasi agar tidak berulang.'
  },
  {
    id: 32,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Dalam sebuah pengadaan barang kantor, seorang rekanan vendor menawarkan komisi khusus kepada Anda sebagai panitia pengadaan agar perusahaannya diloloskan pada tahap evaluasi administrasi. Sikap Anda adalah...',
    options: {
      A: 'Menolaknya secara halus dan tetap merahasiakan peristiwa tersebut agar vendor tidak malu.',
      B: 'Mempertimbangkannya selama kualitas barang vendor tersebut memang cukup baik.',
      C: 'Menolak tegas tawaran tersebut, menjaga objektivitas evaluasi sesuai aturan, dan melaporkan percobaan suap sesuai mekanisme integritas instansi.',
      D: 'Menerimanya untuk disumbangkan ke kas sosial kantor.',
      E: 'Mengundurkan diri dari panitia pengadaan tanpa menjelaskan alasannya.'
    },
    answer: 'C',
    scores: { A: 4, B: 2, C: 5, D: 1, E: 3 },
    explanation:
      'Integritas anti-suap tidak cukup sekadar diam-diam menolak (poin 4), melainkan juga menegakkan objektivitas dan melaporkan percobaan suap lewat saluran integritas instansi (poin 5).',
    tip: 'Tawaran suap vendor: Tolak tegas + Tetap objektif + Lapor saluran resmi.'
  },
  {
    id: 33,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Atasan Anda membatalkan keikutsertaan Anda dalam pelatihan bergengsi di luar kota pada hari terakhir karena ada pekerjaan strategis kantor yang sangat membutuhkan keahlian Anda. Perasaan dan sikap Anda adalah...',
    options: {
      A: 'Merasa sangat kecewa dan mengerjakan pekerjaan strategis tersebut dengan setengah hati.',
      B: 'Tetap memaksa berangkat pelatihan karena surat undangan sudah keluar atas nama Anda.',
      C: 'Mengajukan cuti mendadak sebagai bentuk kekecewaan terhadap keputusan atasan.',
      D: 'Menerima keputusan dengan lapang dada, fokus menuntaskan pekerjaan strategis secara optimal, dan menanyakan peluang pengembangan kompetensi pada kesempatan berikutnya.',
      E: 'Menerima tugas dengan syarat atasan memberikan insentif tambahan kepada Anda.'
    },
    answer: 'D',
    scores: { A: 2, B: 3, C: 1, D: 5, E: 4 },
    explanation:
      'ASN profesional menempatkan kepentingan organisasi di atas agenda pribadi dengan tetap optimis dan berkomunikasi profesional mengenai jadwal pelatihan berikutnya.',
    tip: 'Kepentingan dinas mendesak mengalahkan agenda pribadi/pelatihan, tanpa sikap pamrih.'
  },
  {
    id: 34,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda melihat rekan dekat Anda sering melakukan presensi kehadiran pada pagi hari lalu meninggalkan kantor untuk mengurus bisnis pribadinya hingga sore. Sebagai rekan kerja yang profesional, sikap Anda adalah...',
    options: {
      A: 'Membiarkannya karena itu urusan pribadi dan tidak mengganggu pekerjaan Anda langsung.',
      B: 'Ikut melakukan hal serupa karena merasa pengawasan kantor cukup longgar.',
      C: 'Menegurnya dengan keras di hadapan seluruh pegawai agar menjadi contoh.',
      D: 'Menyebarkan perilakunya kepada pegawai lain agar ia mendapat sanksi sosial.',
      E: 'Mengingatkannya secara pribadi dan santun tentang kewajiban disiplin ASN; jika terus berulang dan merugikan kinerja unit, melaporkannya melalui mekanisme atasan.'
    },
    answer: 'E',
    scores: { A: 3, B: 1, C: 4, D: 2, E: 5 },
    explanation:
      'Penegakan disiplin secara proporsional dilakukan bertahap: tegur personal secara santun terlebih dahulu, lalu eskalasi resmi ke atasan bila pelanggaran terus berulang.',
    tip: 'Rekan melanggar disiplin: Ingatkan personal dulu -> jika berulang, lapor jalur resmi.'
  },
  {
    id: 35,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Pekerjaan rutin Anda hari ini selesai dua jam lebih awal dari jam pulang kantor, sementara sebagian rekan di subbagian Anda masih sibuk menyelesaikan target laporan triwulan. Yang Anda lakukan adalah...',
    options: {
      A: 'Bersantai memainkan ponsel di meja karena seluruh kewajiban harian Anda sudah beres.',
      B: 'Meninjau ulang kualitas pekerjaan Anda, lalu menawarkan bantuan kepada rekan yang masih kewalahan atau menyiapkan rencana kerja esok hari.',
      C: 'Meminta izin pulang lebih awal agar tidak membuang waktu di kantor.',
      D: 'Keluar kantor menuju kafe terdekat sampai menjelang waktu presensi pulang.',
      E: 'Membaca buku hiburan di ruang rapat sampai jam kerja berakhir.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 3, D: 1, E: 4 },
    explanation:
      'Etos kerja ASN profesional memaksimalkan jam kerja secara produktif: mengecek mutu pekerjaan sendiri, membantu tim, dan menyiapkan agenda berikutnya.',
    tip: 'Selesai kerja lebih cepat? Cek ulang hasil + bantu rekan / siapkan rencana esok.'
  },
  {
    id: 36,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Menjelang pemilihan kepala daerah, seorang teman dekat yang menjadi tim sukses salah satu pasangan calon meminta Anda membagikan materi kampanye di status media sosial pribadi Anda. Sikap Anda sebagai ASN adalah...',
    options: {
      A: 'Menolak secara tegas namun santun dengan menjelaskan kewajiban netralitas ASN dalam politik praktis.',
      B: 'Membagikannya khusus untuk daftar kontak teman dekat saja agar tidak diketahui kantor.',
      C: 'Menyetujuinya dengan syarat menggunakan akun anonim.',
      D: 'Memberi tanda suka (like) saja pada unggahan kampanyenya sebagai bentuk dukungan diam-diam.',
      E: 'Menyarankannya meminta bantuan rekan ASN lain yang berbeda instansi.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 1, D: 3, E: 4 },
    explanation:
      'UU ASN mewajibkan netralitas penuh bagi ASN di dunia nyata maupun media sosial (termasuk larangan like/share/komentar kampanye). Opsi A tegas, santun, dan edukatif.',
    tip: 'Netralitas ASN mutlak! Tidak share, tidak like, tidak pakai akun anonim.'
  },
  {
    id: 37,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda mendapat penilaian kinerja yang lebih rendah dari ekspektasi pada indikator ketepatan analisis dari atasan Anda. Respons profesional yang paling tepat adalah...',
    options: {
      A: 'Memprotes hasil penilaian karena Anda merasa sudah bekerja paling lembur di kantor.',
      B: 'Menerima begitu saja sambil mengurangi semangat kerja karena merasa usaha tidak dihargai.',
      C: 'Menerima evaluasi secara terbuka, meminta umpan balik spesifik area yang perlu ditingkatkan, dan menyusun rencana perbaikan diri.',
      D: 'Membanding-bandingkan kinerja Anda dengan rekan lain yang nilainya lebih tinggi.',
      E: 'Mengajukan permohonan pindah unit kerja agar mendapat atasan yang berbeda.'
    },
    answer: 'C',
    scores: { A: 2, B: 3, C: 5, D: 1, E: 4 },
    explanation:
      'Sikap profesional terhadap evaluasi kinerja adalah terbuka menerima umpan balik, menggali aspek spesifik yang kurang, dan merancang perbaikan nyata.',
    tip: 'Evaluasi kurang memuaskan -> terbuka + minta feedback spesifik + rencana perbaikan.'
  },

  // === ANTI RADIKALISME (38 - 45) ===
  {
    id: 38,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Anda melihat seorang rekan kerja baru di kantor secara diam-diam membagikan tautan kajian daring yang berisi ajakan menolak ideologi Pancasila dan mengganti dasar negara. Sikap Anda adalah...',
    options: {
      A: 'Mengabaikannya karena setiap orang memiliki kebebasan berpendapat di ruang pribadi.',
      B: 'Mengucilkannya bersama rekan-rekan lain agar ia tidak betah bekerja di kantor.',
      C: 'Ikut menyimak kajian tersebut untuk sekadar menambah wawasan.',
      D: 'Mengajak rekan tersebut berdialog secara baik-baik tentang komitmen ASN terhadap Pancasila, serta melaporkan temuan tersebut kepada atasan atau unit pembinaan pegawai sesuai prosedur.',
      E: 'Memarahinya di depan seluruh pegawai saat apel pagi.'
    },
    answer: 'D',
    scores: { A: 1, B: 3, C: 2, D: 5, E: 4 },
    explanation:
      'Anti Radikalisme BKN menekankan deteksi dini, dialog persuasif, dan pelaporan lewat mekanisme pembinaan ASN tanpa main hakim sendiri atau membiarkan.',
    tip: 'Rumus Anti Radikalisme di kantor: Dialog santun tentang komitmen Pancasila + lapor jalur resmi pembinaan.'
  },
  {
    id: 39,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Di grup lingkungan perumahan Anda, beredar pesan berantai provokatif yang menyebut pemerintah sengaja menindas kelompok tertentu dan mengajak warga melakukan aksi kekerasan. Langkah yang Anda ambil adalah...',
    options: {
      A: 'Langsung meneruskan pesan tersebut ke grup lain untuk menanyakan kebenarannya.',
      B: 'Menghapus pesan tersebut dari ponsel Anda tanpa melakukan tindakan apa pun.',
      C: 'Keluar dari grup perumahan agar tidak ikut terlibat masalah.',
      D: 'Menanggapi dengan emosi dan menuduh pengirim pesan sebagai pelaku kejahatan.',
      E: 'Mengecek fakta melalui sumber resmi, meluruskan informasi secara tenang di grup, serta mengingatkan warga agar tidak terprovokasi ajakan kekerasan.'
    },
    answer: 'E',
    scores: { A: 1, B: 4, C: 3, D: 2, E: 5 },
    explanation:
      'ASN aktif menangkal radikalisme digital dengan verifikasi fakta (tabayyun), meluruskan hoaks secara tenang, dan mencegah provokasi kekerasan.',
    tip: 'Hoaks provokatif di grup: Cek fakta sumber resmi + klarifikasi tenang + redam ajakan kekerasan.'
  },
  {
    id: 40,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Dalam sebuah diskusi santai di kantin kantor, seorang rekan menyatakan bahwa menghormati bendera Merah Putih saat upacara merupakan tindakan yang tidak perlu dilakukan dan ia memilih selalu menghindari upacara. Respons Anda adalah...',
    options: {
      A: 'Menyetujui pandangannya karena yang terpenting bagi pegawai hanyalah menyelesaikan pekerjaan.',
      B: 'Menjelaskan dengan tenang dan santun makna penghormatan bendera sebagai simbol penghormatan kepada perjuangan bangsa dan wujud kesetiaan ASN pada NKRI.',
      C: 'Diam saja agar suasana makan siang tetap nyaman.',
      D: 'Menertawakan pandangannya di depan pegawai lain.',
      E: 'Langsung melaporkannya ke aparat penegak hukum tanpa pernah mengajaknya berdiskusi.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 3, D: 2, E: 4 },
    explanation:
      'Pendekatan edukatif dan moderat untuk meluruskan kesalahpahaman simbol negara lebih efektif menyadarkan rekan daripada diam atau mempermalukannya.',
    tip: 'Paham keliru tentang simbol negara -> luruskan dengan dialog tenang dan substansi kebangsaan.'
  },
  {
    id: 41,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Instansi Anda menyelenggarakan kegiatan penguatan moderasi beragama dan wawasan kebangsaan bagi seluruh pegawai. Seorang rekan mengajak Anda membolos kegiatan tersebut karena dianggap hanya formalitas. Sikap Anda adalah...',
    options: {
      A: 'Menolak ajakannya dengan baik, menghadiri kegiatan secara aktif, dan mengajaknya ikut serta karena pembinaan wawasan kebangsaan penting untuk memperkuat persatuan.',
      B: 'Mengikuti ajakannya karena materi wawasan kebangsaan sudah pernah dipelajari sejak sekolah.',
      C: 'Hadir sebentar hanya untuk mengisi daftar hadir lalu pulang.',
      D: 'Tetap hadir sendiri tanpa peduli apakah rekan tersebut ikut atau tidak.',
      E: 'Melaporkan ajakan membolosnya kepada panitia sebelum menasihatinya.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 2, D: 4, E: 3 },
    explanation:
      'Nilai tertinggi bukan hanya menolak ajakan negatif dan hadir sendiri (poin 4), tetapi juga persuasif mengajak rekan ikut membangun wawasan kebangsaan (poin 5).',
    tip: 'Beda poin 5 vs 4: Poin 5 punya dampak positif ke diri sendiri SEKALIGUS mengajak rekan.'
  },
  {
    id: 42,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Anda mengetahui adanya kelompok eksklusif di lingkungan tempat tinggal yang melarang anggotanya bergaul dengan warga berbeda keyakinan dan mulai memengaruhi anak-anak muda setempat dengan doktrin intoleran. Tindakan Anda sebagai warga sekaligus ASN adalah...',
    options: {
      A: 'Tidak ikut campur selama keluarga Anda tidak diganggu oleh kelompok tersebut.',
      B: 'Mendatangi markas kelompok tersebut sendirian untuk membubarkan kegiatan mereka.',
      C: 'Berkoordinasi dengan pengurus RT/RW, tokoh masyarakat, dan aparat terkait untuk memantau secara bijak serta mendorong kegiatan sosial lintas warga yang inklusif.',
      D: 'Mengajak warga lain melakukan pengusiran paksa terhadap seluruh anggota kelompok.',
      E: 'Memposting kecurigaan Anda di media sosial agar viral.'
    },
    answer: 'C',
    scores: { A: 2, B: 3, C: 5, D: 1, E: 4 },
    explanation:
      'Penanganan indikasi intoleransi/eksklusivisme harus taat hukum, kolaboratif bersama tokoh masyarakat dan aparat, serta mencegah main hakim sendiri.',
    tip: 'Anti Radikalisme di masyarakat: Koordinasi RT/RW, tokoh, aparat + bangun kegiatan inklusif.'
  },
  {
    id: 43,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Pada saat Anda menjadi panitia rekrutmen tenaga pendukung di instansi, Anda menemukan jejak digital salah satu pelamar yang berulang kali mengunggah konten ujaran kebencian terhadap Pancasila dan kelompok minoritas. Sikap Anda adalah...',
    options: {
      A: 'Tetap meloloskannya jika nilai tes akademiknya paling tinggi.',
      B: 'Langsung menggugurkannya secara sepihak tanpa berkoordinasi dengan panitia lain.',
      C: 'Mengabaikan jejak digital karena yang dinilai cukup berkas administrasi saja.',
      D: 'Menggunakan temuan jejak digital tersebut secara objektif sesuai ketentuan seleksi sebagai bahan verifikasi integritas kebangsaan bersama tim penilai.',
      E: 'Membagikan profil pelamar tersebut ke grup umum agar menjadi peringatan.'
    },
    answer: 'D',
    scores: { A: 2, B: 4, C: 1, D: 5, E: 3 },
    explanation:
      'Penapisan paham intoleran dalam seleksi wajib objektif, terverifikasi, dan diputuskan kolektif sesuai aturan panitia tanpa melanggar privasi publik.',
    tip: 'Jangan putuskan sepihak (poin 4), tapi bawa temuan objektif ke mekanisme verifikasi tim penilai (poin 5).'
  },
  {
    id: 44,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Anak muda di sekitar lingkungan Anda banyak mengonsumsi potongan video ceramah ekstrem yang dipotong di luar konteks sehingga memicu sikap mudah menyalahkan kelompok lain. Sebagai ASN yang peduli, kontribusi nyata yang dapat Anda lakukan adalah...',
    options: {
      A: 'Menyita gawai anak-anak muda tersebut agar tidak lagi membuka internet.',
      B: 'Membiarkannya karena itu sepenuhnya tanggung jawab orang tua masing-masing.',
      C: 'Melarang seluruh kegiatan keagamaan remaja di lingkungan tersebut.',
      D: 'Hanya menasihati anak sendiri tanpa peduli lingkungan sekitar.',
      E: 'Menginisiasi kegiatan literasi digital dan diskusi kebangsaan yang menyenangkan bersama karang taruna agar mereka mampu memilah informasi secara kritis dan moderat.'
    },
    answer: 'E',
    scores: { A: 2, B: 3, C: 1, D: 4, E: 5 },
    explanation:
      'Pencegahan radikalisme pada generasi muda paling efektif melalui literasi digital, pemikiran kritis, dan diskusi moderat berbasis komunitas.',
    tip: 'Kata kunci pencegahan radikalisme generasi muda: literasi digital + kritis + moderat + komunitas.'
  },
  {
    id: 45,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Sebuah organisasi masyarakat yang telah resmi dilarang pemerintah karena bertentangan dengan Pancasila kembali mencoba menggalang dana di sekitar kantor Anda dengan kedok kegiatan sosial kemanusiaan. Sikap Anda adalah...',
    options: {
      A: 'Tetap menyumbang sedikit uang karena tujuannya terdengar baik untuk kemanusiaan.',
      B: 'Menolak memberikan donasi, mengimbau rekan kerja agar menyalurkan bantuan melalui lembaga resmi yang kredibel, dan melaporkan aktivitas tersebut kepada pihak berwenang.',
      C: 'Menolak menyumbang lalu langsung pergi tanpa memberi tahu siapa pun.',
      D: 'Meminta mereka mencari donasi di tempat lain yang jauh dari kantor Anda.',
      E: 'Membiarkan rekan lain menyumbang karena itu hak masing-masing.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 4, D: 3, E: 2 },
    explanation:
      'Penggalangan dana kelompok terlarang sering berkedok filantropi. Menolak, mengarahkan rekan ke lembaga donasi resmi/terverifikasi, dan melapor ke aparat adalah sikap paling waspada.',
    tip: 'Donasi mencurigakan/ormas terlarang: Tolak + arahkan ke lembaga resmi + lapor berwenang.'
  }
];
