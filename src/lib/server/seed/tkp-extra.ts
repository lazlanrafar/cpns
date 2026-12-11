import type { QuestionSeed } from '../../types';

export const TKP_EXTRA_QUESTIONS: QuestionSeed[] = [
  // === PELAYANAN PUBLIK (241 - 256) ===
  {
    id: 241,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Lima belas menit setelah jam operasional loket ditutup dan sistem kasir telah direkap, seorang warga datang terengah-engah membawa berkas permohonan surat keterangan darurat untuk keperluan rawat inap orang tuanya di rumah sakit malam itu juga. Sikap Anda sebagai petugas pelayanan adalah...',
    options: {
      A: 'Menolak dengan sopan karena jam layanan telah berakhir dan sistem sudah ditutup.',
      B: 'Mendengarkan kondisinya dengan empati, mengecek kelengkapan berkas, lalu berkoordinasi dengan atasan atau petugas jaga mengenai mekanisme layanan darurat agar warga terbantu tanpa melanggar prosedur.',
      C: 'Langsung menerbitkan surat secara manual tanpa pencatatan sistem agar warga bisa segera pulang.',
      D: 'Memintanya datang paling awal keesokan pagi dengan jaminan nomor antrean pertama.',
      E: 'Menyarankannya menghubungi pihak rumah sakit agar meminta perpanjangan waktu pengumpulan dokumen.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 4, E: 3 },
    explanation:
      'Poin 5 (B) memadukan empati pada situasi darurat kemanusiaan dengan ketaatan prosedur melalui koordinasi atasan. Opsi D (poin 4) ramah namun belum mencoba mengupayakan solusi darurat di hari yang sama, sedangkan C melanggar akuntabilitas pencatatan.',
    tip: 'Trik Sang Tutor: Kondisi darurat di luar jam layanan = empati + cek berkas + koordinasi atasan/jalur darurat resmi, jangan terbitkan ilegal.'
  },
  {
    id: 242,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Pendingin ruangan (AC) di ruang tunggu pelayanan puskesmas tempat Anda bekerja rusak sejak pagi sehingga udara terasa pengap dan beberapa ibu hamil serta balita mulai gelisah menunggu giliran. Sementara teknisi baru bisa datang siang hari. Tindakan paling tepat yang Anda lakukan adalah...',
    options: {
      A: 'Memasang pengumuman permintaan maaf di pintu masuk dan tetap bekerja seperti biasa di dalam ruangan ber-AC.',
      B: 'Meminta warga yang tidak tahan panas untuk menunggu di luar gedung sampai namanya dipanggil.',
      C: 'Menunda seluruh layanan hingga teknisi selesai memperbaiki AC agar tidak ada keluhan.',
      D: 'Segera membuka ventilasi, menyediakan kipas angin cadangan serta air minum, dan memprioritaskan antrean ibu hamil serta balita di area yang paling sejuk sambil mempercepat alur layanan.',
      E: 'Melaporkan kerusakan kepada bagian umum dan menunggu tindak lanjut mereka.'
    },
    answer: 'D',
    scores: { A: 2, B: 1, C: 3, D: 5, E: 4 },
    explanation:
      'Poin 5 (D) menunjukkan respons proaktif mengatasi keterbatasan fasilitas secara langsung demi kenyamanan kelompok rentan. Opsi E (poin 4) tepat secara administratif tetapi pasif menghadapi penderitaan warga di lapangan saat itu.',
    tip: 'Trik Viracun: Fasilitas rusak jangan cuma lapor lalu diam (poin 4); lakukan mitigasi cepat di tempat + lindungi kelompok rentan (poin 5).'
  },
  {
    id: 243,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Saat bertugas di meja pelayanan terpadu, Anda melihat rekan di loket sebelah melayani seorang warga dengan wajah masam, menjawab pertanyaan dengan ketus, dan sesekali sibuk membalas pesan di ponsel pribadinya. Warga tersebut tampak canggung dan tidak berani bertanya lebih lanjut. Sikap Anda adalah...',
    options: {
      A: 'Membantu menjelaskan informasi yang dibutuhkan warga tersebut dengan ramah jika diperlukan, lalu mengingatkan rekan kerja secara pribadi dengan santun setelah loket sepi tentang standar etika pelayanan.',
      B: 'Menegur rekan kerja tersebut dengan suara keras di depan warga agar ia segera memperbaiki sikapnya.',
      C: 'Membiarkannya saja karena setiap petugas bertanggung jawab atas loketnya masing-masing.',
      D: 'Langsung melaporkannya kepada kepala kantor agar rekan tersebut diberi surat peringatan.',
      E: 'Meminta maaf kepada warga atas sikap rekan Anda di depan antrean lain tanpa menegur rekan tersebut.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 1, D: 4, E: 3 },
    explanation:
      'Poin 5 (A) memastikan hak warga tetap terlayani ramah sekaligus menjaga marwah rekan melalui teguran personal yang santun. Opsi D (poin 4) kurang mengedepankan pembinaan kolegial awal dan membiarkan warga saat itu tetap kebingungan.',
    tip: 'Rumus rekan cuek di loket: Selamatkan layanan warga dulu + ingatkan rekan secara empat mata.'
  },
  {
    id: 244,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Instansi Anda mulai mewajibkan pendaftaran layanan perizinan secara daring melalui aplikasi ponsel. Seorang pedagang pasar berusia lanjut datang ke kantor dengan ponsel jadul yang tidak mendukung aplikasi tersebut dan mengaku tidak paham cara mendaftar online. Tindakan Anda adalah...',
    options: {
      A: 'Menyampaikan bahwa aturan baru wajib dipatuhi sehingga ia harus membeli ponsel pintar terlebih dahulu.',
      B: 'Menyarankannya menggunakan jasa calo di depan kantor agar pendaftarannya cepat selesai.',
      C: 'Memintanya pulang untuk meminta bantuan anak atau cucunya mendaftarkan dari rumah.',
      D: 'Memberinya brosur panduan tertulis cara mengunduh dan menggunakan aplikasi.',
      E: 'Mengarahkannya ke pojok layanan pendampingan (assisted service) kantor dan membantu menginputkan pendaftarannya secara langsung sesuai data asli dengan sabar.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 4, D: 3, E: 5 },
    explanation:
      'Poin 5 (E) menerapkan prinsip transformasi digital yang inklusif tanpa menyingkirkan warga gaptek dan lansia. Opsi C (poin 4) masih cukup solutif namun membuat warga harus bolak-balik dan bergantung pada pihak lain.',
    tip: 'Warga gaptek/lansia menghadapi layanan digital? Jangan suruh pulang (poin 4), dampingi langsung di pojok layanan kantor (poin 5).'
  },
  {
    id: 245,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Kantor pelayanan pajak daerah baru memberlakukan prosedur verifikasi tambahan untuk mencegah pemalsuan dokumen. Akibatnya, sejumlah wajib pajak mengkritik keras di ruang tunggu karena proses dinilai menjadi lebih berbelit dibanding sebelumnya. Sikap Anda sebagai petugas pelayanan adalah...',
    options: {
      A: 'Ikut mengeluhkan kebijakan baru tersebut bersama warga agar mereka merasa dipahami.',
      B: 'Menjelaskan bahwa ini aturan pusat sehingga warga tidak perlu protes kepada petugas loket.',
      C: 'Menjelaskan dengan tenang tujuan prosedur baru demi keamanan data warga, membantu mempercepat alur yang bisa dipandu, serta mencatat masukan warga sebagai bahan evaluasi pimpinan.',
      D: 'Mengabaikan keluhan warga selama pekerjaan verifikasi di meja Anda berjalan lancar.',
      E: 'Melewati sebagian tahap verifikasi bagi wajib pajak yang terlihat sudah sangat kesal.'
    },
    answer: 'C',
    scores: { A: 2, B: 3, C: 5, D: 4, E: 1 },
    explanation:
      'Poin 5 (C) mengedukasi manfaat kebijakan baru dengan santun, tetap membantu kelancaran layanan, dan menyalurkan aspirasi warga secara resmi. Opsi D (poin 4) patuh SOP namun abai terhadap komunikasi publik yang menenangkan.',
    tip: 'Prosedur baru dikritik = edukasi manfaatnya + bantu kelancaran + catat masukan untuk evaluasi.'
  },
  {
    id: 246,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang ibu hamil tua datang mengurus dokumen kependudukan dan terlihat pucat karena harus berdiri lama lantaran kursi prioritas sedang penuh ditempati pengunjung muda yang asyik bermain ponsel. Langkah paling tepat yang Anda lakukan adalah...',
    options: {
      A: 'Membiarkannya karena yang datang lebih dahulu berhak duduk di kursi mana saja.',
      B: 'Menegur keras pengunjung muda tersebut di hadapan seluruh ruang tunggu agar segera berdiri.',
      C: 'Meminta ibu hamil tersebut bersabar karena gilirannya tinggal beberapa nomor lagi.',
      D: 'Mengambilkan segelas air minum saja tanpa mencarikan tempat duduk.',
      E: 'Menghampiri pengunjung muda secara sopan untuk mengedukasi fungsi kursi prioritas, mempersilakan ibu hamil duduk nyaman, dan memfasilitasi layanan jalur prioritas baginya.'
    },
    answer: 'E',
    scores: { A: 1, B: 3, C: 2, D: 4, E: 5 },
    explanation:
      'Poin 5 (E) proaktif menertibkan hak kursi prioritas secara santun sekaligus memastikan ibu hamil segera mendapat layanan prioritas. Opsi D (poin 4) menunjukkan empati awal namun belum menyelesaikan masalah utama yaitu tempat duduk dan prioritas antrean.',
    tip: 'Kelompok rentan (ibu hamil/lansia/disabilitas) = tegur santun pengguna kursi + fasilitasi jalur prioritas.'
  },
  {
    id: 247,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Ketika Anda sedang menangani penerbitan sertifikat tanah, seorang pemohon menawari Anda bingkisan makanan mahal dan kupon belanja sebagai tanda terima kasih karena merasa berkasnya dibantu dengan ramah. Ia menegaskan bahwa pemberian itu bukan suap karena sertifikat sudah selesai terbit. Sikap Anda adalah...',
    options: {
      A: 'Menolak pemberian tersebut secara santun sambil menjelaskan bahwa pelayanan prima adalah kewajiban ASN dan instansi melarang penerimaan gratifikasi dalam bentuk apa pun.',
      B: 'Menerima bingkisan makanannya saja untuk dimakan bersama staf loket agar pemohon tidak tersinggung.',
      C: 'Menerima keduanya lalu melaporkannya ke Unit Pengendalian Gratifikasi (UPG) minggu depan.',
      D: 'Menolak kupon belanja namun menerima makanannya karena nilainya dianggap wajar.',
      E: 'Memintanya menitipkan bingkisan tersebut di pos satpam saja.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 4, D: 3, E: 1 },
    explanation:
      'Poin 5 (A) mencegah gratifikasi sejak awal secara tegas dan santun. Opsi C (poin 4) patuh mekanisme pelaporan UPG, tetapi dalam konteks pelayanan langsung di loket, menolak di tempat sejak awal jauh lebih tepat dan mencegah konflik kepentingan.',
    tip: 'Trik Viracun: Gratifikasi langsung di hadapan kita = TOLAK HALUS DI TEMPAT (poin 5). Lapor UPG baru dipakai jika pemberian tidak bisa ditolak langsung (misal dikirim via kurir).'
  },
  {
    id: 248,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang warga penyandang disabilitas tuli datang ke loket informasi untuk menanyakan persyaratan pembuatan kartu pencari kerja. Tidak ada petugas di loket yang menguasai bahasa isyarat. Tindakan terbaik Anda adalah...',
    options: {
      A: 'Memintanya datang kembali lain hari dengan membawa pendamping yang bisa berbicara.',
      B: 'Berbicara dengan suara jauh lebih keras dan cepat agar ia bisa membaca gerak bibir Anda.',
      C: 'Menyambutnya dengan ramah, berkomunikasi menggunakan tulisan yang jelas atau aplikasi teks-ke-suara di gawai, memastikan ia paham setiap syarat, serta mengusulkan pelatihan dasar bahasa isyarat ke atasan.',
      D: 'Menyerahkan lembar persyaratan tercetak lalu tersenyum tanpa memastikan apakah ia sudah mengerti.',
      E: 'Meminta petugas lain menggantikan Anda karena merasa canggung berkomunikasi.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 4, E: 3 },
    explanation:
      'Poin 5 (C) memberikan layanan inklusif langsung dengan media tulisan/digital yang efektif plus inisiatif peningkatan kapasitas instansi. Opsi D (poin 4) sopan tetapi belum memastikan warga benar-benar memahami informasi.',
    tip: 'Pelayanan disabilitas = adaptasi media komunikasi langsung + pastikan paham + usul perbaikan jangka panjang.'
  },
  {
    id: 249,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Pemadaman listrik mendadak terjadi di kantor kecamatan tempat Anda bekerja sementara generator cadangan membutuhkan waktu 30 menit untuk dinyalakan. Antrean warga di ruang pelayanan mulai ramai dan beberapa mengeluh karena sudah mengambil cuti kerja. Langkah Anda adalah...',
    options: {
      A: 'Menutup tirai loket dan beristirahat di ruang belakang sampai listrik menyala kembali.',
      B: 'Menyampaikan informasi secara terbuka tentang kendala listrik dan estimasi waktu pemulihan, sekaligus tetap menerima serta memverifikasi kelengkapan berkas fisik warga agar proses lebih cepat begitu sistem menyala.',
      C: 'Meminta seluruh warga pulang dan datang kembali esok hari agar tidak menumpuk.',
      D: 'Menunggu di meja loket dengan diam sambil sesekali mengecek kondisi komputer.',
      E: 'Menjelaskan bahwa pemadaman adalah kesalahan PLN sehingga kantor tidak dapat disalahkan.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 2, D: 4, E: 3 },
    explanation:
      'Poin 5 (B) mengombinasikan transparansi estimasi waktu dengan langkah proaktif memeriksa berkas fisik secara paralel sehingga waktu tunggu warga tetap produktif. Opsi D (poin 4) tetap siaga di meja tetapi tidak proaktif memberi kepastian informasi dan solusi.',
    tip: 'Kendala sistem/listrik padam: Info transparan + kerjakan tahapan manual yang bisa dicicil (verifikasi berkas).'
  },
  {
    id: 250,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Anda mengetahui bahwa seorang oknum petugas keamanan di area parkir kantor pelayanan kerap menawarkan jasa "jalur cepat" berbayar kepada warga yang ingin mengurus izin usaha. Tindakan yang paling tepat Anda ambil adalah...',
    options: {
      A: 'Membiarkannya karena area parkir bukan bagian dari wilayah tugas loket Anda.',
      B: 'Membantu memproses berkas yang dibawanya selama warga memang bersedia membayar.',
      C: 'Menegurnya secara terbuka di depan ruang pelayanan agar warga tahu praktik tersebut salah.',
      D: 'Memastikan seluruh antrean di loket diproses ketat sesuai urutan resmi, mengedukasi warga bahwa layanan bebas calo, serta melaporkan indikasi pungli tersebut kepada atasan atau tim pengawas internal.',
      E: 'Menasihati oknum tersebut agar tidak melakukannya saat jam sibuk.'
    },
    answer: 'D',
    scores: { A: 2, B: 1, C: 4, D: 5, E: 3 },
    explanation:
      'Poin 5 (D) memutus rantai percaloan secara menyeluruh: menjaga integritas antrean, mengedukasi warga, dan melapor lewat saluran pengawasan resmi. Opsi C (poin 4) berani menolak tetapi dapat memicu kegaduhan di ruang pelayanan tanpa jaminan penindakan sistemik.',
    tip: 'Indikasi pungli/calo di lingkungan kantor = tutup celah di loket + edukasi warga + lapor pengawas internal.'
  },
  {
    id: 251,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang warga dari luar kota salah membawa fotokopi dokumen yang belum dilegalisasi, padahal syarat resmi mewajibkan dokumen asli atau fotokopi terlegalisasi. Ia memohon dengan sangat agar tetap diloloskan karena jarak rumahnya sangat jauh. Sikap Anda adalah...',
    options: {
      A: 'Meloloskannya sekali ini saja atas dasar rasa kasihan.',
      B: 'Menolak tegas dan menyuruhnya kembali ke kota asal tanpa penjelasan lebih lanjut.',
      C: 'Menjelaskan dengan empati bahwa persyaratan legalisasi bersifat wajib sesuai aturan, lalu mengecek apakah instansi menyediakan alternatif verifikasi digital resmi atau layanan kirim berkas susulan agar ia tidak perlu bolak-balik.',
      D: 'Memintanya membayar biaya administrasi tambahan sebagai jaminan berkas.',
      E: 'Menyarankannya mencoba peruntungan di loket petugas lain yang mungkin lebih longgar.'
    },
    answer: 'C',
    scores: { A: 2, B: 4, C: 5, D: 1, E: 3 },
    explanation:
      'Poin 5 (C) tetap teguh pada SOP sambil mencari alternatif resmi yang meringankan warga (verifikasi digital/susulan). Opsi B (poin 4) memang taat aturan, namun kaku dan minim empati solutif.',
    tip: 'Trik Sang Tutor: Jangan pernah langgar SOP karena kasihan (poin rendah), tapi cari alternatif RESMI yang memudahkan warga (poin 5).'
  },
  {
    id: 252,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Warga mengirimkan keluhan melalui kanal pengaduan resmi mengenai petugas lapangan unit Anda yang datang terlambat dua jam dari jadwal pengukuran lahan tanpa kabar. Sebagai penanggung jawab layanan pengaduan, langkah Anda adalah...',
    options: {
      A: 'Menghapus aduan tersebut setelah menghubungi petugas agar catatan kinerja unit tetap bersih.',
      B: 'Membela petugas lapangan dengan beralasan kemacetan lalu lintas adalah hal yang wajar.',
      C: 'Menyimpan aduan tersebut untuk dibahas pada rapat evaluasi akhir tahun.',
      D: 'Menyampaikan balasan otomatis standar bahwa aduan telah diterima tanpa tindak lanjut jadwal.',
      E: 'Merespons aduan dengan permintaan maaf yang tulus, mengonfirmasi kendala ke petugas lapangan, memastikan jadwal layanan tuntas sesuai komitmen, serta mengevaluasi ketepatan waktu tim.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
    explanation:
      'Poin 5 (E) menangani pengaduan secara akuntabel dan tuntas dari klarifikasi, penyelesaian layanan warga, hingga perbaikan internal. Opsi D (poin 4) cepat merespons secara formalitas tetapi belum menyelesaikan substansi keluhan warga.',
    tip: 'Penanganan komplain publik: Akui & minta maaf + verifikasi internal + pastikan layanan selesai + evaluasi.'
  },
  {
    id: 253,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Saat hujan deras mengguyur wilayah kerja Anda, seorang warga datang dalam kondisi basah kuyup untuk mengurus surat pindah domisili, sementara formulir yang dibawanya ikut rusak terkena air. Tindakan Anda adalah...',
    options: {
      A: 'Memintanya membeli dan mencetak ulang formulir di tempat fotokopi seberang jalan yang masih hujan.',
      B: 'Menyarankannya pulang dulu untuk berganti pakaian dan kembali saat cuaca cerah.',
      C: 'Menegurnya karena kurang berhati-hati menjaga dokumen penting saat hujan.',
      D: 'Menawarkan tisu atau tempat berteduh yang nyaman, menyediakan formulir pengganti dari kantor, serta membantunya mengisi kembali agar urusannya selesai hari itu juga.',
      E: 'Tetap memproses formulir yang basah dan tulisannya kabur seadanya agar cepat selesai.'
    },
    answer: 'D',
    scores: { A: 3, B: 4, C: 1, D: 5, E: 2 },
    explanation:
      'Poin 5 (D) menampilkan keramahan tinggi sekaligus solusi langsung dengan menyediakan formulir baru yang rapi sesuai standar arsip. Opsi B (poin 4) berniat baik menjaga kenyamanan warga, tetapi menunda penyelesaian kebutuhannya.',
    tip: 'Pelayanan prima = empati kecil yang nyata + solusi tuntas tanpa mengorbankan kualitas dokumen.'
  },
  {
    id: 254,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Unit Anda memiliki keterbatasan jumlah kursi dan loket sehingga setiap hari Senin antrean warga selalu membeludak hingga keluar teras kantor. Sebagai staf pelayanan yang peduli, usulan atau tindakan terbaik Anda adalah...',
    options: {
      A: 'Menganalisis pola jam padat antrean, lalu mengusulkan kepada atasan pengaturan jadwal layanan berbasis sesi (booking waktu) serta penempatan petugas pengarah di pintu masuk.',
      B: 'Membatasi kuota antrean harian secara drastis agar ruang tunggu selalu terlihat sepi dan rapi.',
      C: 'Tetap melayani seperti biasa karena keterbatasan ruang merupakan tanggung jawab bagian sarana.',
      D: 'Meminta warga tidak datang pada hari Senin dan memindahkan urusannya ke hari Jumat.',
      E: 'Mempercepat pelayanan dengan mengurangi ketelitian pemeriksaan berkas di hari Senin.'
    },
    answer: 'A',
    scores: { A: 5, B: 3, C: 4, D: 2, E: 1 },
    explanation:
      'Poin 5 (A) memecahkan akar masalah penumpukan antrean melalui inovasi manajerial berbasis data tanpa mengurangi hak akses warga. Opsi C (poin 4) menunjukkan ketekunan rutin namun kurang inisiatif perbaikan sistem layanan.',
    tip: 'Keterbatasan kapasitas fisik? Cari inovasi manajemen alur (booking sesi/petugas pengarah), bukan kurangi kuota atau ketelitian.'
  },
  {
    id: 255,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang warga negara asing (WNA) yang bekerja secara resmi di daerah Anda datang mengurus surat keterangan domisili, namun ia kesulitan berbahasa Indonesia dan petugas di loket depan tampak panik menghindar. Anda memiliki kemampuan bahasa Inggris yang cukup baik. Sikap Anda adalah...',
    options: {
      A: 'Menunggu diminta atasan terlebih dahulu agar tidak dianggap melangkahi petugas loket depan.',
      B: 'Segera menawarkan bantuan dengan ramah kepada petugas loket depan untuk memandu komunikasi dengan WNA tersebut hingga proses administrasinya selesai sesuai ketentuan.',
      C: 'Menyarankan WNA tersebut datang bersama penerjemah tersumpah di lain hari.',
      D: 'Menulis persyaratan dalam bahasa Indonesia lalu meminta WNA menerjemahkannya sendiri.',
      E: 'Membiarkan petugas loket depan belajar menyelesaikan masalahnya sendiri.'
    },
    answer: 'B',
    scores: { A: 3, B: 5, C: 2, D: 4, E: 1 },
    explanation:
      'Poin 5 (B) proaktif memanfaatkan kompetensi bahasa demi kelancaran pelayanan publik sekaligus membantu rekan kerja secara kolegial. Opsi D (poin 4) memberi upaya mandiri, tetapi kurang efisien dan kurang ramah ketika Anda sendiri mampu langsung menjembatani.',
    tip: 'Punya keahlian yang dibutuhkan warga saat rekan kesulitan? Langsung ulurkan tangan secara santun.'
  },
  {
    id: 256,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Menjelang libur panjang hari raya, jumlah pemohon dokumen perjalanan di kantor Anda melonjak dua kali lipat. Seorang kenalan dari organisasi almamater Anda meminta tolong agar berkas keluarganya dititipkan lewat Anda di luar sistem antrean resmi. Sikap Anda adalah...',
    options: {
      A: 'Menolak permintaan titipan tersebut dengan sopan, menjelaskan sistem antrean resmi yang berlaku bagi semua warga, dan membantu menginformasikan jadwal kuota resmi yang masih tersedia.',
      B: 'Menerima titipan berkasnya lalu memasukkannya saat jam lembur agar tidak diketahui pemohon lain.',
      C: 'Menolak secara dingin dan memblokir nomornya karena dianggap mengajak melanggar aturan.',
      D: 'Menyuruhnya menghubungi kepala bidang saja karena Anda tidak berani mengambil risiko.',
      E: 'Memproses berkas salah satu anggota keluarganya saja agar terlihat adil bagi kedua pihak.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 4, D: 3, E: 2 },
    explanation:
      'Poin 5 (A) menegakkan asas kesetaraan layanan secara tegas, santun, dan tetap informatif memberikan akses sesuai prosedur. Opsi C (poin 4) berintegritas menolak tetapi memutus silaturahmi secara emosional dan tidak edukatif.',
    tip: 'Beda poin 5 vs 4 pada permintaan jalur khusus: Tolak santun + arahkan ke kuota resmi (5) vs tolak keras/blokir (4).'
  },

  // === JEJARING KERJA (257 - 270) ===
  {
    id: 257,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda tergabung dalam tim penyusun acara hari jadi instansi yang terdiri atas beberapa subbagian. Menjelang hari pelaksanaan, koordinasi tim mulai renggang dan beberapa anggota saling menunggu instruksi tanpa inisiatif. Tindakan Anda adalah...',
    options: {
      A: 'Fokus menyelesaikan tugas bagian Anda sendiri saja agar tidak ikut disalahkan jika acara gagal.',
      B: 'Mengeluhkan kekompakan tim kepada atasan dan meminta struktur panitia dirombak total.',
      C: 'Menginisiasi pertemuan singkat untuk menyelaraskan progres masing-masing, memetakan kendala bersama, dan membangun kembali semangat kolaborasi tim.',
      D: 'Mengambil alih seluruh tugas anggota lain secara diam-diam agar acara tetap berjalan.',
      E: 'Menunggu ketua panitia menyadari situasi tersebut dan memanggil seluruh anggota.'
    },
    answer: 'C',
    scores: { A: 3, B: 2, C: 5, D: 1, E: 4 },
    explanation:
      'Poin 5 (C) menunjukkan kepemimpinan kolaboratif untuk mencairkan kebuntuan dan menggerakkan kembali sinergi tim. Opsi E (poin 4) menghargai hirarki ketua panitia namun terlalu pasif ketika tenggat acara sudah dekat.',
    tip: 'Tim kurang kompak/pasif = inisiasi sinkronisasi progres + bangun komunikasi terbuka.'
  },
  {
    id: 258,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Seorang rekan satu tim sering melempar bagian pekerjaan yang sulit kepada anggota lain dengan alasan sedang sibuk, padahal Anda melihat ia sering menghabiskan waktu mengobrol santai di jam kerja. Sikap Anda yang paling tepat adalah...',
    options: {
      A: 'Membalasnya dengan ikut melempar sebagian pekerjaan Anda kepadanya.',
      B: 'Mengajaknya berbicara secara pribadi dan terbuka mengenai pembagian tanggung jawab yang adil; jika tidak ada perubahan, membahas pembagian beban kerja secara objektif bersama ketua tim.',
      C: 'Langsung melaporkannya kepada kepala bagian tanpa pernah berbicara dengannya terlebih dahulu.',
      D: 'Menerima seluruh lemparan tugasnya dengan diam agar suasana tim tidak memanas.',
      E: 'Menyindir kebiasaannya di grup obrolan tim agar rekan lain ikut menegurnya.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 4, D: 3, E: 2 },
    explanation:
      'Poin 5 (B) menerapkan etika jejaring kerja yang dewasa: komunikasi personal terlebih dahulu, lalu eskalasi objektif ke ketua tim bila tetap berulang. Opsi C (poin 4) melewatkan ruang perbaikan personal secara langsung.',
    tip: 'Trik Sang Tutor: Rekan egois/lempar tugas = tegur personal santun dulu -> jika bandel baru lapor/bahas bersama ketua tim.'
  },
  {
    id: 259,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Divisi perencanaan dan divisi keuangan berbeda pandangan tajam terkait mekanisme penyaluran dana bantuan program pemberdayaan desa. Perbedaan ini membuat draf petunjuk teknis tertunda hampir sepekan. Sebagai perwakilan salah satu divisi, langkah Anda adalah...',
    options: {
      A: 'Bersikukuh bahwa pandangan divisi Anda paling benar karena paling memahami kebutuhan lapangan.',
      B: 'Menyerahkan seluruh keputusan kepada divisi keuangan agar draf cepat selesai tanpa perdebatan.',
      C: 'Menunda pembahasan lebih lanjut hingga pimpinan puncak mengeluarkan perintah sepihak.',
      D: 'Mengusulkan rapat kerja bersama kedua divisi untuk menyandingkan dasar regulasi dan kebutuhan lapangan guna merumuskan jalan tengah yang akuntabel.',
      E: 'Mengkritik kekakuan divisi keuangan dalam forum internal divisi Anda sendiri.'
    },
    answer: 'D',
    scores: { A: 2, B: 3, C: 4, D: 5, E: 1 },
    explanation:
      'Poin 5 (D) meredam ego sektoral antardivisi melalui dialog berbasis regulasi dan data lapangan demi solusi bersama. Opsi C (poin 4) mengandalkan pimpinan tanpa inisiatif rekonsiliasi teknis antarunit.',
    tip: 'Beda pendapat antardivisi: cari forum diskusi bersama berbasis data & regulasi untuk menemukan jalan tengah.'
  },
  {
    id: 260,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda baru dipindahkan ke tim proyek yang anggotanya sudah bekerja bersama selama bertahun-tahun dan memiliki ritme kerja sangat cepat serta istilah internal yang belum Anda kenal. Agar cepat beradaptasi dalam tim baru, Anda akan...',
    options: {
      A: 'Diam saja saat rapat dan berpura-pura paham agar tidak dianggap kurang kompeten.',
      B: 'Meminta seluruh anggota tim memperlambat ritme kerja mereka mengikuti kecepatan Anda.',
      C: 'Hanya mengerjakan tugas administratif ringan sambil menunggu waktu berjalan.',
      D: 'Meminta atasan memindahkan Anda kembali ke tim lama yang lebih nyaman.',
      E: 'Aktif mempelajari dokumen proyek terdahulu, tidak segan bertanya dengan sopan mengenai istilah yang belum dipahami, dan meminta masukan rekan agar cepat selaras.'
    },
    answer: 'E',
    scores: { A: 2, B: 3, C: 4, D: 1, E: 5 },
    explanation:
      'Poin 5 (E) menunjukkan kerendahan hati belajar, inisiatif mandiri membaca dokumen, dan keterbukaan berkomunikasi dengan tim baru. Opsi C (poin 4) tetap berkontribusi namun tidak mempercepat integrasi kompetensi ke inti tim.',
    tip: 'Adaptasi tim baru = pelajari dokumen + aktif bertanya sopan + serap umpan balik.'
  },
  {
    id: 261,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Instansi Anda diminta berkolaborasi dengan dinas kesehatan, dinas pendidikan, dan komunitas relawan lokal untuk menyukseskan program pencegahan stunting. Pada tahap persiapan, arus informasi sering simpang siur karena terlalu banyak pihak terlibat. Solusi jejaring kerja terbaik adalah...',
    options: {
      A: 'Mengusulkan agar masing-masing instansi menjalankan program sendiri-sendiri di wilayah berbeda.',
      B: 'Membatasi pelibatan komunitas relawan agar jumlah peserta rapat lebih sedikit.',
      C: 'Mengandalkan komunikasi lisan saat bertemu di lapangan saja agar lebih fleksibel.',
      D: 'Membentuk kanal komunikasi terpadu dengan penunjukan narahubung (PIC) tiap unsur serta menyusun matriks pembagian tugas dan jadwal evaluasi berkala.',
      E: 'Menunggu dinas kesehatan mengambil kendali penuh karena stunting merupakan isu kesehatan.'
    },
    answer: 'D',
    scores: { A: 2, B: 1, C: 3, D: 5, E: 4 },
    explanation:
      'Poin 5 (D) menata kolaborasi lintas instansi dan komunitas secara sistematis melalui PIC, kanal tunggal, dan matriks peran. Opsi E (poin 4) menghormati sektor utama namun kurang berperan aktif merapikan koordinasi lintas sektor.',
    tip: 'Kolaborasi lintas instansi + komunitas: Kanal terpadu + PIC jelas + matriks peran + evaluasi berkala.'
  },
  {
    id: 262,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Saat presentasi hasil kerja tim di hadapan pimpinan, salah satu anggota tim lupa membawa data pendukung penting sehingga suasana rapat sempat canggung. Kebetulan Anda menyimpan salinan data cadangan tersebut di laptop Anda. Sikap Anda adalah...',
    options: {
      A: 'Menyampaikan di depan pimpinan bahwa rekan tersebut kurang siap lalu mengambil alih seluruh presentasi.',
      B: 'Membantu melengkapi pemaparan secara halus dengan menampilkan data cadangan tersebut sebagai satu kesatuan tim tanpa menyudutkan rekan Anda.',
      C: 'Membiarkannya mengatasi sendiri agar menjadi pelajaran baginya untuk lebih teliti.',
      D: 'Menunggu hingga rapat selesai baru memberi tahu bahwa Anda sebenarnya membawa datanya.',
      E: 'Mengusulkan kepada pimpinan agar presentasi tim ditunda ke minggu depan.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 3, E: 4 },
    explanation:
      'Poin 5 (B) mengutamakan keberhasilan tim dan saling menutupi celah secara elegan di hadapan pimpinan. Opsi E (poin 4) mencegah rasa malu rekan, tetapi mengorbankan efektivitas rapat padahal solusinya ada di tangan Anda.',
    tip: 'Saling melengkapi (back-up) dalam tim tanpa menjatuhkan rekan di depan umum = poin 5.'
  },
  {
    id: 263,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda memiliki perbedaan gaya kerja dengan rekan satu ruangan: ia senang berdiskusi santai sambil bekerja, sedangkan Anda membutuhkan ketenangan tinggi untuk menyusun telaah kebijakan. Lama-kelamaan Anda merasa fokus kerja terganggu. Langkah terbaik Anda adalah...',
    options: {
      A: 'Langsung meminta kepala subbagian memindahkan meja Anda ke ruangan lain tanpa berbicara dengannya.',
      B: 'Memasang wajah kesal setiap kali ia mulai mengajak bicara agar ia peka sendiri.',
      C: 'Ikut mengobrol panjang lebar meskipun pekerjaan Anda akhirnya tertunda.',
      D: 'Memakai penyumbat telinga dan mengabaikannya setiap kali ia menyapa.',
      E: 'Mengomunikasikan secara santun bahwa Anda tetap senang berdiskusi dengannya, namun meminta kesepakatan jam fokus kerja bersama agar target masing-masing tetap tercapai.'
    },
    answer: 'E',
    scores: { A: 3, B: 2, C: 1, D: 4, E: 5 },
    explanation:
      'Poin 5 (E) menjaga keharmonisan relasi sekaligus produktivitas melalui komunikasi asertif dan kesepakatan jam fokus. Opsi D (poin 4) menyelesaikan gangguan suara namun berisiko menciptakan jarak sosial di ruang kerja.',
    tip: 'Konflik gaya kerja antarrekan: komunikasi asertif santun + sepakati aturan main bersama.'
  },
  {
    id: 264,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dalam proyek pengembangan pariwisata daerah, instansi Anda perlu menggandeng pelaku usaha lokal, akademisi, dan kelompok sadar wisata (pokdarwis). Namun, pelaku usaha merasa suaranya kurang didengar dalam rancangan awal pemerintah. Sebagai fasilitator jejaring kerja, Anda akan...',
    options: {
      A: 'Tetap menjalankan rancangan awal pemerintah karena dokumennya sudah disahkan secara internal.',
      B: 'Menyerahkan seluruh rancangan program kepada pelaku usaha agar mereka puas.',
      C: 'Membuka forum diskusi terarah (FGD) yang setara untuk menyerap masukan pelaku usaha, lalu memadukannya dengan kajian akademisi dan kebutuhan pokdarwis.',
      D: 'Mencatat keluhan pelaku usaha secara informal tanpa perlu mengubah rancangan program.',
      E: 'Mengganti mitra pelaku usaha dengan asosiasi lain yang lebih mudah menyetujui konsep pemerintah.'
    },
    answer: 'C',
    scores: { A: 3, B: 2, C: 5, D: 4, E: 1 },
    explanation:
      'Poin 5 (C) membangun kemitraan kolaboratif (pentahelix) yang inklusif dengan menyinergikan aspirasi seluruh pemangku kepentingan. Opsi D (poin 4) mendengarkan secara formalitas tetapi belum mengintegrasikan masukan secara nyata.',
    tip: 'Kemitraan eksternal: dengar setara (FGD) + sinergikan masukan seluruh unsur.'
  },
  {
    id: 265,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda melihat seorang pegawai baru di unit sebelah sering tampak bingung saat mengurus administrasi lintas unit karena belum mengenal alur kerja kantor, sementara rekan di unitnya sendiri sedang sibuk dinas luar. Sikap Anda adalah...',
    options: {
      A: 'Menyapa dengan ramah, memperkenalkan alur administrasi lintas unit secara ringkas, dan mengenalkannya kepada kontak kunci agar ia mudah berkoordinasi.',
      B: 'Membiarkannya belajar dari kesalahan sendiri supaya cepat mandiri.',
      C: 'Menyarankannya membaca buku panduan kepegawaian tebal di perpustakaan kantor.',
      D: 'Mengerjakan seluruh administrasi miliknya selama sebulan penuh.',
      E: 'Menunggu ia datang sendiri ke meja Anda untuk meminta bantuan.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 3, D: 2, E: 4 },
    explanation:
      'Poin 5 (A) membangun jejaring kerja inklusif dengan membantu pegawai baru memahami peta koordinasi secara mandiri. Opsi E (poin 4) terbuka membantu jika diminta, tetapi kurang proaktif membangun iklim kerja suportif.',
    tip: 'Proaktif membimbing & menghubungkan rekan baru ke kontak kerja (poin 5) > pasif menunggu diminta (poin 4).'
  },
  {
    id: 266,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Seorang rekan dari divisi lain meminta bantuan data operasional untuk keperluan laporan mendadak pimpinannya. Anda tahu data tersebut memang saling berkaitan, tetapi biasanya membutuhkan surat permintaan resmi antarunit. Tindakan yang paling tepat adalah...',
    options: {
      A: 'Langsung menolak mentah-mentah karena ia belum membawa surat resmi.',
      B: 'Memeriksa klasifikasi keamanan data, berkoordinasi dengan atasan Anda agar data dapat dibagikan secara cepat dan akuntabel sambil menuntaskan pencatatan administrasi resminya.',
      C: 'Langsung mengirimkan seluruh data mentah melalui pesan pribadi tanpa memberi tahu atasan.',
      D: 'Memintanya menunggu seminggu sampai alur surat-menyurat selesai tanpa menawarkan percepatan.',
      E: 'Menyuruhnya mencari sendiri data perkiraan dari laporan tahun lalu.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 4, E: 3 },
    explanation:
      'Poin 5 (B) menyeimbangkan kelincahan kolaborasi lintas unit dengan kepatuhan tata kelola data melalui persetujuan atasan dan pencatatan resmi. Opsi D (poin 4) taat prosedur tetapi kaku menghadapi kebutuhan mendesak organisasi.',
    tip: 'Kolaborasi lintas unit mendesak = cepat membantu + tetap aman secara izin atasan & pencatatan.'
  },
  {
    id: 267,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Setelah proyek kolaborasi bersama instansi mitra selesai dengan hasil memuaskan, beberapa anggota tim menganggap hubungan kerja telah berakhir dan tidak perlu lagi menjaga komunikasi dengan mitra tersebut. Pandangan Anda adalah...',
    options: {
      A: 'Setuju, karena menjaga komunikasi setelah proyek selesai hanya membuang waktu kerja.',
      B: 'Hanya menghubungi mereka kembali jika suatu saat instansi Anda membutuhkan bantuan.',
      C: 'Menjaga hubungan akrab hanya dengan pimpinan instansi mitra agar karier Anda terbantu.',
      D: 'Cukup mengirim laporan akhir proyek lalu menutup seluruh kanal komunikasi bersama.',
      E: 'Mengirimkan ucapan apresiasi, menyampaikan laporan evaluasi bersama, dan merawat silaturahmi profesional agar sinergi di program mendatang tetap kuat.'
    },
    answer: 'E',
    scores: { A: 1, B: 3, C: 2, D: 4, E: 5 },
    explanation:
      'Poin 5 (E) mencerminkan prinsip jejaring kerja berkelanjutan: apresiasi, evaluasi bersama, dan pemeliharaan relasi profesional jangka panjang. Opsi D (poin 4) menuntaskan kewajiban administratif namun tidak merawat keberlanjutan jejaring.',
    tip: 'Jejaring kerja bukan transaksional sesaat; rawat apresiasi & evaluasi pascaproyek.'
  },
  {
    id: 268,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dalam rapat tim, usulan rekan junior yang sebenarnya sangat inovatif sempat terpotong dan diabaikan oleh seorang anggota senior yang mendominasi pembicaraan. Sebagai sesama anggota tim, tindakan Anda adalah...',
    options: {
      A: 'Membuka ruang bicara kembali dengan sopan agar rekan junior dapat menuntaskan gagasannya, lalu mengajak seluruh tim menimbang kelebihan setiap usulan secara objektif.',
      B: 'Mendukung pendapat anggota senior saja demi menjaga suasana tetap tenang.',
      C: 'Memotong balik pembicaraan anggota senior dengan nada tinggi untuk membela rekan junior.',
      D: 'Menghibur rekan junior setelah rapat selesai tanpa membela idenya saat rapat berlangsung.',
      E: 'Diam saja karena pengaturan jalannya diskusi adalah urusan pimpinan rapat.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 2, D: 4, E: 3 },
    explanation:
      'Poin 5 (A) menciptakan ruang kolaborasi yang setara dan menghargai ide terbaik tanpa memicu konflik senioritas. Opsi D (poin 4) berempati secara personal namun gagal menyelamatkan gagasan bernilai bagi tim.',
    tip: 'Trik Viracun: Tim sehat menghargai ide secara objektif, bukan senioritas — beri ruang bicara dengan santun.'
  },
  {
    id: 269,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dua rekan satu subbagian Anda terlibat salah paham pribadi di luar kantor yang terbawa hingga suasana kerja menjadi dingin dan menghambat serah terima berkas antar keduanya. Sikap Anda adalah...',
    options: {
      A: 'Ikut mencari tahu detail masalah pribadi mereka lalu memilih pihak yang menurut Anda benar.',
      B: 'Menjauhi keduanya agar Anda tidak ikut terseret dalam perselisihan.',
      C: 'Mendekati keduanya secara netral, mengingatkan pentingnya menjaga profesionalitas dan kelancaran alur berkas bersama, serta mendorong mereka menyelesaikan kesalahpahaman secara dewasa.',
      D: 'Melaporkan konflik pribadi mereka kepada bagian kepegawaian agar salah satunya dimutasi.',
      E: 'Mengambil alih seluruh serah terima berkas di antara mereka tanpa berbicara apa pun.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 3, E: 4 },
    explanation:
      'Poin 5 (C) berperan sebagai mediator kolegial yang netral agar konflik personal tidak merusak kinerja tim. Opsi E (poin 4) menjaga pekerjaan sementara tetap jalan, namun tidak menyentuh akar kebuntuan komunikasi keduanya.',
    tip: 'Konflik rekan menghambat kerja = bersikap netral + jembatani komunikasi demi kelancaran tugas.'
  },
  {
    id: 270,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Atasan menugaskan Anda menyusun program literasi keuangan desa bersama bank daerah dan karang taruna setempat. Di tengah jalan, karang taruna mengeluh jadwal rapat selalu ditentukan sepihak pada jam kerja sehingga anggota mereka yang kuliah atau bekerja tidak bisa hadir. Respons Anda adalah...',
    options: {
      A: 'Tetap mempertahankan jadwal jam kerja karena aturan kantor mengharuskan rapat di jam dinas.',
      B: 'Mengganti karang taruna dengan perangkat desa saja agar jadwal lebih mudah diatur.',
      C: 'Meminta perwakilan karang taruna tetap hadir meski hanya satu orang agar formalitas terpenuhi.',
      D: 'Berkoordinasi dengan seluruh mitra untuk mencari opsi jadwal fleksibel atau format rapat hibrida (daring/rekaman ringkasan) yang memungkinkan partisipasi aktif semua pihak.',
      E: 'Mengirimkan hasil keputusan rapat saja kepada karang taruna setelah bank dan kantor sepakat.'
    },
    answer: 'D',
    scores: { A: 2, B: 1, C: 4, D: 5, E: 3 },
    explanation:
      'Poin 5 (D) mengakomodasi keterbatasan mitra komunitas melalui koordinasi jadwal atau format hibrida agar kolaborasi benar-benar partisipatif. Opsi C (poin 4) masih mengupayakan keterlibatan, tetapi kurang inklusif terhadap aspirasi mitra.',
    tip: 'Kolaborasi bersama komunitas: adaptasi format (hibrida/fleksibel) agar semua mitra bisa berpartisipasi aktif.'
  },

  // === SOSIAL BUDAYA (271 - 284) ===
  {
    id: 271,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Sebagai CPNS baru, Anda menerima SK penempatan di sebuah pulau terluar kategori daerah 3T dengan akses listrik terbatas dan sinyal internet tidak stabil. Keluarga besar menyarankan Anda segera mengajukan pindah setelah masa percobaan selesai. Sikap Anda adalah...',
    options: {
      A: 'Menerima penempatan sementara sambil terus melobi kenalan agar bisa cepat mutasi ke kota asal.',
      B: 'Bekerja secukupnya saja karena fasilitas di daerah 3T tidak sebanding dengan beban kerja.',
      C: 'Menjalankan amanah penempatan dengan penuh dedikasi, segera beradaptasi dengan kehidupan masyarakat setempat, dan mencari inovasi kerja yang sesuai dengan kondisi lapangan.',
      D: 'Menolak penempatan tersebut dan memilih mendaftar ulang CPNS tahun depan di formasi kota besar.',
      E: 'Menerima penempatan dengan perasaan tertekan sehingga sering mengambil izin pulang ke kota asal.'
    },
    answer: 'C',
    scores: { A: 2, B: 3, C: 5, D: 1, E: 4 },
    explanation:
      'Poin 5 (C) menunjukkan komitmen pengabdian ASN di seluruh wilayah NKRI disertai adaptasi sosial budaya dan kreativitas kerja di wilayah 3T. Opsi E (poin 4) masih bersedia hadir di lokasi penempatan, namun mentalitas dan dedikasinya belum utuh.',
    tip: 'Trik Sang Tutor: Penempatan daerah 3T = terima dengan ikhlas + adaptasi dengan warga lokal + tetap inovatif.'
  },
  {
    id: 272,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Di kantor baru Anda yang mayoritas pegawainya berasal dari daerah setempat, rekan-rekan sering menyelipkan bahasa daerah saat diskusi rapat tidak resmi sehingga Anda dan dua pegawai pendatang lain kesulitan mengikuti arah pembicaraan. Tindakan Anda yang paling tepat adalah...',
    options: {
      A: 'Mempelajari kosakata dasar bahasa daerah setempat sebagai bentuk penghargaan budaya, sekaligus mengingatkan secara ramah agar diskusi kerja tetap menggunakan bahasa Indonesia supaya semua anggota paham.',
      B: 'Memprotes dengan nada keras bahwa penggunaan bahasa daerah di kantor melanggar aturan negara.',
      C: 'Diam saja sepanjang rapat dan hanya berkomunikasi dengan sesama pegawai pendatang.',
      D: 'Mengeluhkan kebiasaan mereka kepada pimpinan puncak agar dikeluarkan larangan ketat.',
      E: 'Menerka-nerka sendiri maksud pembicaraan mereka tanpa pernah bertanya.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 3, D: 4, E: 1 },
    explanation:
      'Poin 5 (A) menyeimbangkan kecerdasan adaptasi budaya (mau belajar bahasa lokal) dengan ketegasan santun memakai bahasa persatuan demi inklusivitas kerja. Opsi D (poin 4) langsung mengandalkan intervensi pimpinan tanpa pendekatan persuasif terlebih dahulu.',
    tip: 'Hambatan bahasa daerah di kantor: hargai & pelajari budaya lokal + ajak santun gunakan bahasa Indonesia dalam diskusi kerja.'
  },
  {
    id: 273,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Saat Anda bertugas melayani masyarakat di sebuah daerah pedalaman, warga mengundang Anda menghadiri upacara syukuran panen adat yang melibatkan jamuan serta ritual tradisi lokal yang berbeda dengan latar belakang budaya Anda, tetapi tidak bertentangan dengan keyakinan agama Anda. Sikap Anda adalah...',
    options: {
      A: 'Menolak undangan dengan alasan ASN harus menjaga jarak formal dari masyarakat.',
      B: 'Datang sebentar lalu langsung pulang tanpa menyapa tokoh masyarakat setempat.',
      C: 'Menghadiri acara namun mengkritik tradisi mereka karena dianggap kurang modern.',
      D: 'Menghadiri undangan dengan penuh hormat, mengikuti bagian acara yang selaras dengan keyakinan Anda, serta memanfaatkannya untuk mempererat kedekatan dengan warga.',
      E: 'Mengirimkan perwakilan staf honorer saja agar Anda bisa beristirahat di rumah dinas.'
    },
    answer: 'D',
    scores: { A: 2, B: 4, C: 1, D: 5, E: 3 },
    explanation:
      'Poin 5 (D) memperlihatkan sikap menghormati adat lokal secara bijak dan proporsional guna membangun kepercayaan publik. Opsi B (poin 4) masih menghargai undangan tetapi kurang membangun interaksi hangat sebagai pelayan masyarakat.',
    tip: 'Undangan adat/budaya lokal (aman & tidak bertentangan dengan akidah): hadir penuh hormat + bangun kedekatan.'
  },
  {
    id: 274,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Dalam proses pembagian kelompok tugas lapangan, Anda mendengar seorang rekan bergumam meremehkan rekan lain berdasarkan stereotip asal suku dengan mengatakan bahwa orang dari suku tertentu biasanya kurang teliti. Respons Anda adalah...',
    options: {
      A: 'Tertawa kecil saja karena menganggapnya hanya candaan biasa di lingkungan kerja.',
      B: 'Menyetujui komentarnya agar tidak terjadi perdebatan sebelum tugas lapangan dimulai.',
      C: 'Menjauhi rekan tersebut dan membicarakan sikap intolerannya kepada pegawai lain.',
      D: 'Membiarkannya saja selama penilaian kinerja akhirnya tetap ditentukan oleh atasan.',
      E: 'Meluruskan secara santun namun tegas bahwa kualitas kerja ditentukan oleh kompetensi individu, bukan latar belakang suku, serta mengajak tim menilai secara objektif.'
    },
    answer: 'E',
    scores: { A: 2, B: 1, C: 3, D: 4, E: 5 },
    explanation:
      'Poin 5 (E) mematahkan stereotip antarsuku secara bermartabat dan edukatif sebagai wujud ASN perekat bangsa. Opsi D (poin 4) tidak ikut menyebarkan prasangka tetapi bersikap pasif terhadap diskriminasi di depan mata.',
    tip: 'Trik Viracun: Stereotip suku/agama di kantor jangan dianggap candaan atau didiamkan — luruskan santun berbasis objektivitas.'
  },
  {
    id: 275,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Menjelang hari besar keagamaan yang dirayakan oleh sebagian rekan kerja Anda, jadwal piket layanan informasi kantor tetap harus berjalan melayani masyarakat yang tidak merayakan. Sebagai pegawai yang tidak merayakan hari besar tersebut, sikap Anda adalah...',
    options: {
      A: 'Menolak jadwal piket karena tanggal merah adalah hak libur semua pegawai tanpa terkecuali.',
      B: 'Bersedia mengambil giliran piket atau bertukar jadwal dengan ikhlas agar rekan yang merayakan hari besar dapat beribadah dan berkumpul bersama keluarga dengan tenang.',
      C: 'Mau menggantikan piket asalkan rekan tersebut membayar uang kompensasi pribadi kepada Anda.',
      D: 'Menunggu perintah paksa dari atasan baru bersedia masuk piket.',
      E: 'Meminta kantor menutup layanan publik seluruhnya saja agar adil bagi semua pegawai.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 4, E: 3 },
    explanation:
      'Poin 5 (B) memadukan solidaritas toleransi antarumat beragama dengan komitmen keberlanjutan pelayanan publik tanpa pamrih. Opsi D (poin 4) tetap patuh perintah dinas namun belum menunjukkan inisiatif empati lintas agama.',
    tip: 'Toleransi nyata di kantor = sukarela back-up piket saat rekan merayakan hari besar keagamaan.'
  },
  {
    id: 276,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Anda ditunjuk menjadi koordinator bantuan bencana alam di sebuah kecamatan yang penduduknya majemuk. Beredar isu di posko bahwa penyaluran logistik lebih memprioritaskan warga dari kelompok tertentu sehingga suasana antarpengungsi mulai tegang. Langkah cepat Anda adalah...',
    options: {
      A: 'Menghentikan sementara seluruh pembagian bantuan sampai suasana dingin dengan sendirinya.',
      B: 'Mengabaikan isu tersebut karena Anda merasa sudah bekerja dengan jujur.',
      C: 'Meminta aparat memindahkan pengungsi yang protes ke posko kecamatan lain.',
      D: 'Menjelaskan kepada ketua posko saja tanpa memberi penjelasan terbuka kepada pengungsi.',
      E: 'Segera membuka data distribusi logistik secara transparan bersama tokoh lintas elemen setempat, memastikan pembagian adil berbasis tingkat kebutuhan, dan menenangkan warga secara persuasif.'
    },
    answer: 'E',
    scores: { A: 2, B: 3, C: 1, D: 4, E: 5 },
    explanation:
      'Poin 5 (E) meredam konflik sosial melalui transparansi data, pelibatan tokoh lintas elemen, dan prinsip keadilan berbasis kebutuhan. Opsi D (poin 4) berkoordinasi internal tetapi belum menyentuh keresahan langsung masyarakat di posko.',
    tip: 'Isu ketidakadilan sosial di masyarakat: transparan + libatkan tokoh lintas elemen + adil berbasis kebutuhan.'
  },
  {
    id: 277,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Di lingkungan perumahan dinas, warga berencana mengadakan malam keakraban dan pentas seni kemerdekaan. Beberapa keluarga pendatang merasa ragu bergabung karena khawatir tradisi daerah mereka tidak cocok dengan mayoritas warga sekitar. Peran Anda sebagai ASN perekat bangsa adalah...',
    options: {
      A: 'Membiarkan panitia menampilkan budaya mayoritas saja agar persiapan lebih sederhana.',
      B: 'Meminta keluarga pendatang menyesuaikan diri sepenuhnya tanpa perlu diberi panggung khusus.',
      C: 'Menyarankan acara dibatalkan saja daripada menimbulkan rasa tidak nyaman antarwarga.',
      D: 'Mengusulkan konsep panggung keberagaman Nusantara dan aktif mengajak keluarga pendatang turut menampilkan budaya atau kuliner daerahnya agar terjalin rasa saling memiliki.',
      E: 'Mengundang keluarga pendatang hanya sebagai penonton agar mereka tetap merasa diajak.'
    },
    answer: 'D',
    scores: { A: 2, B: 3, C: 1, D: 5, E: 4 },
    explanation:
      'Poin 5 (D) merayakan kebinekaan secara inklusif dengan memberi ruang ekspresi setara bagi semua latar belakang. Opsi E (poin 4) menunjukkan keramahan tetapi menempatkan pendatang secara pasif.',
    tip: 'ASN perekat bangsa: ubah keragaman jadi ruang partisipasi setara, bukan sekadar penonton.'
  },
  {
    id: 278,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Ketika melaksanakan sosialisasi kebijakan pengelolaan sampah di sebuah kelurahan, seorang tokoh warga senior berbicara dengan gaya bahasa yang sangat blak-blakan dan terkesan menolak gagasan Anda. Rekan tim Anda mulai terpancing emosi. Sikap Anda adalah...',
    options: {
      A: 'Membalas dengan nada yang sama tegasnya agar wibawa pemerintah tidak diremehkan.',
      B: 'Tetap tenang menghormati gaya komunikasi lokal, menenangkan rekan tim, lalu menggali inti kekhawatiran tokoh warga tersebut untuk mencari solusi yang sesuai kebiasaan warga setempat.',
      C: 'Menghentikan sesi tanya jawab lebih cepat agar tidak terjadi perdebatan panjang.',
      D: 'Meminta tokoh warga tersebut diam sampai paparan selesai baru boleh berbicara.',
      E: 'Mengalihkan pembicaraan ke topik lain dan mengabaikan keberatan yang ia sampaikan.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 4, D: 2, E: 3 },
    explanation:
      'Poin 5 (B) menunjukkan kematangan emosi dan kecerdasan kultural dalam memahami gaya komunikasi masyarakat yang beragam demi menemukan titik temu. Opsi C (poin 4) menghindari keributan namun gagal menyerap aspirasi kunci warga.',
    tip: 'Warga bicara blak-blakan = pahami gaya komunikasinya, tenang, gali substansi kekhawatirannya.'
  },
  {
    id: 279,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Saat dinas luar ke daerah yang mayoritas masyarakatnya memiliki norma berpakaian dan tata krama bertamu lebih konservatif dibandingkan kota asal Anda, persiapan yang paling bijak Anda lakukan adalah...',
    options: {
      A: 'Mempelajari adat sopan santun setempat sebelum berangkat, menyesuaikan cara berpakaian dan tutur kata dengan norma lokal tanpa meninggalkan identitas profesional ASN.',
      B: 'Tetap mengenakan gaya berpakaian kota besar seperti biasa karena merupakan hak ekspresi pribadi.',
      C: 'Menanyakan kepada warga saat sudah tiba di lokasi apakah mereka keberatan dengan pakaian Anda.',
      D: 'Mengurangi interaksi langsung dengan warga setempat agar tidak salah bersikap.',
      E: 'Meminta panitia daerah memaklumi kebiasaan pegawai dari kota besar.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 4, D: 3, E: 2 },
    explanation:
      'Poin 5 (A) menerapkan pepatah "di mana bumi dipijak, di situ langit dijunjung" secara proaktif sejak tahap persiapan. Opsi C (poin 4) memiliki kesadaran menghormati budaya lokal, tetapi kurang antisipatif sebelum keberangkatan.',
    tip: 'Adaptasi sosial budaya dimulai dari persiapan: pelajari norma lokal & sesuaikan tata krama sejak awal.'
  },
  {
    id: 280,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Di tempat kerja Anda, terjadi kebiasaan pegawai berkumpul dan makan siang hanya bersama rekan yang sedaerah sehingga terbentuk kelompok-kelompok eksklusif yang mulai memengaruhi kelancaran koordinasi kerja lintas unit. Langkah konstruktif Anda adalah...',
    options: {
      A: 'Ikut bergabung hanya dengan kelompok asal daerah Anda agar merasa lebih nyaman.',
      B: 'Menegur setiap kelompok saat jam istirahat agar segera membubarkan diri.',
      C: 'Memulai dari diri sendiri untuk berbaur lintas latar belakang, serta menggagas kegiatan kebersamaan atau diskusi santai lintas unit agar sekat kedaerahan mencair.',
      D: 'Tidak ikut makan siang bersama siapa pun dan memilih makan sendiri di meja kerja.',
      E: 'Melaporkan kebiasaan makan siang tersebut kepada atasan sebagai indikasi perpecahan.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 3, E: 4 },
    explanation:
      'Poin 5 (C) mencairkan eksklusivitas kedaerahan lewat teladan pribadi dan kegiatan lintas unit yang alami tanpa memicu resistensi. Opsi E (poin 4) peduli persatuan tetapi terlalu formalistik untuk masalah interaksi sosial yang bisa diselesaikan secara persuasif.',
    tip: 'Sekat kelompok/primordialisme di kantor: mulai berbaur dari diri sendiri + bangun aktivitas lintas unit.'
  },
  {
    id: 281,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Pada kegiatan gotong royong perbaikan fasilitas balai warga di lingkungan Anda, terjadi perbedaan pendapat antara warga generasi tua yang ingin mempertahankan bentuk arsitektur tradisional dan warga muda yang menginginkan desain serba modern. Sebagai ASN yang tinggal di sana, sikap Anda adalah...',
    options: {
      A: 'Memfasilitasi dialog hangat antargenerasi dan mengusulkan desain perpaduan yang menjaga ciri khas tradisional sekaligus fungsional sesuai kebutuhan modern warga.',
      B: 'Mendukung penuh pendapat warga muda karena desain modern lebih praktis dan tahan lama.',
      C: 'Mendukung penuh warga tua saja demi menghormati orang yang lebih senior.',
      D: 'Memilih netral dengan tidak hadir pada rapat musyawarah warga.',
      E: 'Menyerahkan keputusan sepenuhnya kepada ketua RW tanpa memberikan saran.'
    },
    answer: 'A',
    scores: { A: 5, B: 3, C: 2, D: 1, E: 4 },
    explanation:
      'Poin 5 (A) memperlihatkan peran ASN sebagai jembatan harmoni antargenerasi yang memadukan pelestarian budaya dan fungsi modern. Opsi E (poin 4) menghormati ketua RW namun belum berkontribusi merumuskan solusi kompromi.',
    tip: 'Beda pandangan tradisi vs modernitas: cari sintesis/perpaduan yang menghargai kearifan lokal sekaligus fungsional.'
  },
  {
    id: 282,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Seorang rekan kerja yang baru mengalami kedukaan mendalam di kampung halamannya memiliki tradisi berkabung khusus sehingga ia meminta izin menyesuaikan keterlibatan dalam acara hiburan ulang tahun kantor. Sikap Anda sebagai ketua panitia adalah...',
    options: {
      A: 'Tetap mewajibkannya hadir penuh di acara hiburan agar kekompakan pegawai terjaga.',
      B: 'Menyetujui ketidakhadirannya sambil menyindirnya di depan panitia lain.',
      C: 'Menghormati masa berkabung serta tradisinya dengan memberikan izin penuh empati, menyampaikan belasungkawa bersama tim, dan tetap melibatkan ia pada kegiatan yang sesuai kenyamanan.',
      D: 'Mengizinkannya tidak ikut acara hiburan tanpa perlu menyampaikan perhatian dari tim.',
      E: 'Memintanya mengganti ketidakhadiran dengan membayar iuran acara lebih besar.'
    },
    answer: 'C',
    scores: { A: 2, B: 1, C: 5, D: 4, E: 3 },
    explanation:
      'Poin 5 (C) menggabungkan penghormatan terhadap tradisi berkabung dengan empati nyata yang mempererat ikatan kemanusiaan di kantor. Opsi D (poin 4) sudah memberi izin tetapi terasa dingin secara emosional.',
    tip: 'Kepekaan sosial budaya: hormati tradisi + tunjukkan empati hangat secara kolektif.'
  },
  {
    id: 283,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Anda ditugaskan memfasilitasi musyawarah penentuan lokasi pembangunan fasilitas umum di sebuah desa yang terdiri atas dua dusun dengan latar belakang budaya berbeda. Masing-masing dusun ingin fasilitas dibangun di wilayahnya. Cara Anda menjembatani situasi ini adalah...',
    options: {
      A: 'Menentukan lokasi di dusun yang jumlah penduduknya paling banyak secara sepihak.',
      B: 'Mengundi lokasi dengan koin agar tidak ada pihak yang menyalahkan panitia.',
      C: 'Menunda proyek hingga tahun anggaran berikutnya sampai warga sepakat sendiri.',
      D: 'Meminta kepala desa memutuskan sendiri tanpa melibatkan perwakilan dusun.',
      E: 'Mengajak perwakilan tokoh kedua dusun bermusyawarah secara terbuka dengan memetakan data aksesibilitas yang paling adil dan mudah dijangkau kedua wilayah.'
    },
    answer: 'E',
    scores: { A: 2, B: 3, C: 1, D: 4, E: 5 },
    explanation:
      'Poin 5 (E) mempraktikkan prinsip musyawarah mufakat dan objektivitas data agar tidak menimbulkan kecemburuan sosial antarwilayah. Opsi D (poin 4) menghargai otoritas desa tetapi mengabaikan partisipasi warga yang krusial untuk penerimaan sosial.',
    tip: 'Konflik kepentingan antarwilayah/kelompok: musyawarah inklusif + data objektif (keadilan akses).'
  },
  {
    id: 284,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Seorang rekan kerja yang berbeda keyakinan dengan Anda berinisiatif menawarkan makanan buatan rumahnya saat perayaan hari besar agamanya, namun Anda ragu mengenai kehalalan bahan yang digunakan. Cara menolak atau merespons yang paling menjaga kerukunan adalah...',
    options: {
      A: 'Menerima lalu langsung membuangnya di tempat sampah kantor agar ia tidak tahu.',
      B: 'Menanyakan bahan pembuatannya secara sopan dan hangat; jika sesuai ketentuan keyakinan Anda nikmati dengan senang hati, dan bila tidak sesuai tolak secara halus sambil tetap mengucapkan terima kasih serta selamat merayakan hari besarnya.',
      C: 'Menolak mentah-mentah di depan banyak orang sambil menegaskan bahwa makanan dari luar keyakinan Anda tidak aman.',
      D: 'Menghindari rekan tersebut sepanjang hari agar tidak ditawari makanan.',
      E: 'Mengambil sedikit lalu memaksakan diri memakannya meski bertentangan dengan keyakinan Anda.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 2, D: 4, E: 3 },
    explanation:
      'Poin 5 (B) menunjukkan sikap moderat yang tegas menjaga prinsip keyakinan pribadi sekaligus santun menghargai niat baik rekan berbeda agama. Opsi D (poin 4) menghindari konflik terbuka namun justru menciptakan jarak sosial.',
    tip: 'Trik Sang Tutor: Toleransi sejati = teguh pada keyakinan pribadi + komunikasikan dengan santun dan tetap hangat menghargai rekan.'
  },

  // === TEKNOLOGI INFORMASI DAN KOMUNIKASI (285 - 298) ===
  {
    id: 285,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Instansi Anda baru saja beralih dari sistem persuratan kertas ke aplikasi tata naskah dinas elektronik (TNDE) bertanda tangan digital. Pada pekan pertama, banyak staf masih bingung sehingga proses surat sempat melambat dan sebagian meminta kembali ke cara manual. Sikap Anda adalah...',
    options: {
      A: 'Ikut mengusulkan kembali ke sistem manual karena terbukti lebih cepat pada pekan pertama.',
      B: 'Hanya menggunakan TNDE untuk surat yang diperiksa langsung oleh pimpinan.',
      C: 'Mengkritik tim pengembang aplikasi di grup kantor karena sistem dinilai belum siap.',
      D: 'Konsisten menggunakan TNDE, mencatat kendala teknis yang muncul secara terstruktur untuk dilaporkan ke tim TI, dan berbagi tips praktis penggunaan kepada rekan satu unit.',
      E: 'Tetap memakai TNDE sendiri namun tidak peduli bila rekan lain masih memakai surat kertas.'
    },
    answer: 'D',
    scores: { A: 2, B: 3, C: 1, D: 5, E: 4 },
    explanation:
      'Poin 5 (D) memperlihatkan komitmen penuh terhadap transformasi digital SPBE disertai kontribusi umpan balik teknis dan pendampingan rekan. Opsi E (poin 4) sudah patuh secara individu tetapi kurang mendorong adaptasi kolektif unit.',
    tip: 'Adaptasi aplikasi baru di kantor = pakai konsisten + catat bug/kendala ke tim TI + bantu rekan.'
  },
  {
    id: 286,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Saat Anda hendak mencetak dokumen berisi daftar NIK, nomor rekening, dan alamat penerima beasiswa daerah di printer bersama ruangan, Anda melihat banyak lembaran dokumen sensitif milik unit lain tertinggal berserakan di baki printer. Langkah terbaik Anda terkait perlindungan data pribadi (UU PDP) adalah...',
    options: {
      A: 'Membiarkannya saja lalu menumpuk cetakan Anda di atas dokumen tersebut.',
      B: 'Mengamankan dokumen tertinggal itu untuk segera dikembalikan kepada pemiliknya secara tertutup, memastikan hasil cetak Anda langsung diambil, dan mengusulkan penerapan fitur cetak ber-PIN atau tata tertib keamanan dokumen di ruang kerja.',
      C: 'Memotret dokumen tersebut lalu mengunggahnya ke grup kantor agar pemiliknya segera mengambil.',
      D: 'Membuang seluruh dokumen tertinggal ke tempat sampah biasa agar meja printer rapi.',
      E: 'Mengambil dokumen Anda sendiri saja dan mengingatkan rekan sebelah secara lisan.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 3, E: 4 },
    explanation:
      'Poin 5 (B) menjaga kerahasiaan data pribadi secara menyeluruh dari mitigasi langsung hingga pencegahan sistemik (fitur PIN/tata tertib). Opsi C (poin 1) justru memperluas kebocoran data ke grup, sedangkan E (poin 4) belum mengamankan data sensitif yang tertinggal.',
    tip: 'UU PDP di kantor: lindungi data fisik maupun digital, jangan pernah foto/sebar data sensitif ke grup.'
  },
  {
    id: 287,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Anda terbiasa menggunakan perangkat kerja kantor yang sama secara bergantian dengan staf piket malam. Rekan piket malam menyarankan agar kata sandi akun sistem informasi layanan ditempel pada kertas catatan di samping monitor supaya lebih praktis saat pergantian shift. Sikap Anda adalah...',
    options: {
      A: 'Menyetujuinya karena hanya pegawai ruangan tersebut yang masuk ke area meja kerja.',
      B: 'Menyetujui menempelkan kata sandi tetapi dalam bentuk kode singkatan di bawah papan ketik.',
      C: 'Menolak menempelkannya namun tetap membagikan kata sandi akun pribadi Anda kepadanya lewat pesan singkat.',
      D: 'Menolak tegas praktik berbagi atau menempel kata sandi karena melanggar keamanan informasi, lalu mengusulkan kepada tim TI agar setiap petugas memiliki akun login terpisah sesuai perannya.',
      E: 'Meminta rekan tersebut menghafal kata sandi Anda saja tanpa perlu ditulis.'
    },
    answer: 'D',
    scores: { A: 1, B: 2, C: 3, D: 5, E: 4 },
    explanation:
      'Poin 5 (D) menerapkan prinsip dasar keamanan siber: kerahasiaan kredensial dan akuntabilitas akun individual (role-based access). Opsi E (poin 4) menghindari penulisan terbuka tetapi tetap melanggar larangan berbagi akun pribadi.',
    tip: 'Trik Viracun: Password bersifat rahasia pribadi! Jangan ditempel, jangan dishare — minta akun terpisah ke tim TI.'
  },
  {
    id: 288,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Atasan meminta Anda menyusun draf naskah sambutan dan ringkasan tren kebijakan publik menggunakan bantuan alat kecerdasan buatan (AI) agar pekerjaan lebih cepat. Cara pemanfaatan AI yang paling bijak dan bertanggung jawab di lingkungan ASN adalah...',
    options: {
      A: 'Memasukkan seluruh dokumen rahasia instansi ke AI publik lalu langsung mencetak hasilnya tanpa dibaca ulang.',
      B: 'Menolak menggunakan AI sama sekali karena dianggap tidak orisinal dan berisiko salah.',
      C: 'Memanfaatkan AI hanya untuk membantu kerangka gagasan atau penyuntingan bahasa dengan input data non-rahasia, lalu memverifikasi seluruh fakta, regulasi, serta menyesuaikannya dengan konteks resmi instansi.',
      D: 'Menggunakan AI sepenuhnya lalu mengganti beberapa kata di bagian akhir agar tidak terlihat buatan mesin.',
      E: 'Menyuruh rekan lain yang mengoperasikan AI agar Anda tidak bertanggung jawab jika ada kesalahan fakta.'
    },
    answer: 'C',
    scores: { A: 1, B: 4, C: 5, D: 2, E: 3 },
    explanation:
      'Poin 5 (C) mencerminkan literasi AI yang matang: adaptif memanfaatkan efisiensi teknologi tanpa mengunggah data rahasia dan tetap memverifikasi akurasi regulasi secara manusiawi. Opsi B (poin 4) aman dari kebocoran namun kurang adaptif terhadap instruksi efisiensi TIK.',
    tip: 'Rumus AI di kantor (CPNS 2027!): Pakai untuk efisiensi + JANGAN input data rahasia + WAJIB verifikasi fakta & regulasi.'
  },
  {
    id: 289,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Saat bekerja dari kafe di sela perjalanan dinas luar kota, Anda perlu segera mengakses portal internal kepegawaian yang memuat data penting, sementara jaringan Wi-Fi gratis di lokasi tersebut terbuka tanpa kata sandi. Tindakan keamanan digital yang paling tepat adalah...',
    options: {
      A: 'Langsung terhubung ke Wi-Fi gratis tersebut supaya kuota ponsel pribadi Anda hemat.',
      B: 'Menggunakan Wi-Fi gratis sambil berjanji segera keluar (logout) setelah selesai.',
      C: 'Menunda pekerjaan penting hingga kembali ke kantor tiga hari lagi.',
      D: 'Meminta rekan di kantor login memakai akun Anda untuk mengunduhkan data lalu mengirimkannya lewat pesan biasa.',
      E: 'Menghindari Wi-Fi publik terbuka, lalu menggunakan jaringan seluler pribadi (tethering) serta koneksi VPN resmi instansi jika tersedia untuk mengakses portal internal.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 4, D: 3, E: 5 },
    explanation:
      'Poin 5 (E) mencegah serangan penyadapan (man-in-the-middle) di Wi-Fi publik sekaligus memastikan tugas dinas tetap berjalan lewat tethering/VPN resmi. Opsi C (poin 4) menjaga keamanan data tetapi menunda target pekerjaan yang mendesak.',
    tip: 'Akses sistem kantor di luar kantor: hindari Wi-Fi publik terbuka, gunakan tethering/VPN resmi.'
  },
  {
    id: 290,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Unit Anda mengelola ribuan arsip surat keputusan fisik selama sepuluh tahun terakhir sehingga setiap kali pimpinan membutuhkan data historis, staf harus membongkar lemari hingga berjam-jam. Langkah efisiensi berbasis TIK yang paling tepat Anda usulkan adalah...',
    options: {
      A: 'Merancang sistem pengarsipan digital bertahap dengan standar penamaan berkas dan indeks pencarian pada penyimpanan resmi instansi, lalu mengajukannya ke atasan untuk dijalankan bersama tim.',
      B: 'Memindai dokumen penting lalu menyimpannya di akun cloud gratis pribadi Anda agar mudah dicari.',
      C: 'Tetap mempertahankan sistem lemari fisik karena pemindaian arsip lama memakan tenaga.',
      D: 'Memusnahkan arsip berusia lebih dari tiga tahun tanpa prosedur jadwal retensi arsip agar lemari lega.',
      E: 'Menunggu anggaran pengadaan sistem arsip bernilai miliaran rupiah dari pemerintah pusat.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 3, D: 1, E: 4 },
    explanation:
      'Poin 5 (A) menggabungkan inisiatif digitalisasi bertahap, kerapian indeks pencarian, dan keamanan penyimpanan resmi instansi. Opsi E (poin 4) menunggu solusi resmi namun terlalu pasif ketika perbaikan sederhana bisa segera dimulai.',
    tip: 'Efisiensi kerja digital: inisiatif bertahap + standar rapi + pakai penyimpanan RESMI instansi (bukan akun pribadi).'
  },
  {
    id: 291,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Anda menerima pesan melalui aplikasi pesan singkat dari nomor tidak dikenal yang mengaku sebagai pimpinan instansi Anda, meminta Anda segera mengirimkan berkas kontrak kerja serta mentransfer dana operasional darurat dalam 15 menit. Sikap Anda adalah...',
    options: {
      A: 'Segera mengirimkan berkas kontrak terlebih dahulu agar tidak dianggap membangkang pimpinan.',
      B: 'Tidak memenuhi permintaan tersebut, segera melakukan verifikasi langsung ke nomor resmi atau sekretaris pimpinan, dan melaporkan upaya penipuan (social engineering) tersebut kepada tim keamanan TI.',
      C: 'Membalas pesan tersebut dengan menanyakan nama lengkap dan jabatan pimpinan untuk memastikan.',
      D: 'Mengabaikan pesan itu dan langsung memblokir nomornya tanpa memberi tahu siapa pun.',
      E: 'Meneruskan nomor pengirim ke grup kantor sambil menanyakan apakah itu benar nomor baru pimpinan.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 2, D: 4, E: 3 },
    explanation:
      'Poin 5 (B) menerapkan verifikasi lintas kanal (out-of-band verification) dan pelaporan keamanan untuk melindungi rekan lain dari penipuan impersonasi pimpinan. Opsi D (poin 4) aman secara pribadi tetapi membiarkan rekan lain berisiko menjadi korban berikutnya.',
    tip: 'Penipuan/phishing mengaku pimpinan = jangan turuti + verifikasi lewat kanal resmi berbeda + lapor tim TI.'
  },
  {
    id: 292,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Tim pengelola media sosial resmi instansi berencana membuat konten video edukasi layanan publik yang sedang tren agar menjangkau generasi muda. Salah satu rekan mengusulkan memakai musik populer tanpa izin hak cipta dan menampilkan wajah pemohon layanan secara dekat tanpa persetujuan. Tanggapan Anda adalah...',
    options: {
      A: 'Menyetujuinya selama videonya menarik dan mampu meningkatkan jumlah penonton akun instansi.',
      B: 'Menolak seluruh ide video edukasi karena media sosial instansi sebaiknya cukup berupa teks pengumuman formal.',
      C: 'Tetap merekam wajah pemohon namun buramkan sedikit saja jika ada yang komplain setelah tayang.',
      D: 'Menyetujui penggunaan musik populer tersebut karena akun pemerintah tidak bersifat komersial.',
      E: 'Mendukung ide kreatif konten edukasi tersebut sambil mengingatkan agar menggunakan audio bebas lisensi/berizin resmi serta meminta persetujuan tertulis atau menghindari pengambilan wajah warga demi privasi.'
    },
    answer: 'E',
    scores: { A: 1, B: 3, C: 4, D: 2, E: 5 },
    explanation:
      'Poin 5 (E) mendukung inovasi komunikasi digital sekaligus menjaga etika hak cipta dan perlindungan privasi warga sejak produksi. Opsi C (poin 4) mencoba kompromi tetapi masih melanggar prinsip persetujuan awal (informed consent).',
    tip: 'Medsos resmi instansi: kreatif & adaptif tren, tapi patuh hak cipta + jaga privasi/persetujuan warga.'
  },
  {
    id: 293,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Anda menemukan celah keamanan kecil (bug) pada formulir web layanan instansi yang memungkinkan pengguna melihat sebagian data pendaftar lain jika mengubah angka pada tautan URL. Sebagai ASN yang peduli TIK, langkah Anda adalah...',
    options: {
      A: 'Mengunggah temuan tersebut di media sosial pribadi agar masyarakat waspada dan tim TI cepat bertindak.',
      B: 'Mencoba mengakses lebih banyak data warga lain untuk membuktikan seberapa parah kerentanannya.',
      C: 'Diam saja karena perbaikan situs web bukan bagian dari uraian jabatan Anda.',
      D: 'Mendokumentasikan temuan secara terbatas tanpa menyalin data warga, lalu segera melaporkannya melalui jalur tertutup kepada tim TI dan pimpinan agar celah segera ditutup.',
      E: 'Memberi tahu rekan satu ruangan agar mereka juga ikut memeriksa tautan tersebut.'
    },
    answer: 'D',
    scores: { A: 2, B: 1, C: 3, D: 5, E: 4 },
    explanation:
      'Poin 5 (D) menerapkan etika pelaporan kerentanan yang bertanggung jawab (responsible disclosure) tanpa mengeksploitasi atau menyebarluaskan celah. Opsi A (poin 2) justru berisiko memicu penyalahgunaan oleh pihak tak bertanggung jawab sebelum celah diperbaiki.',
    tip: 'Temukan bug keamanan data? Jangan sebar di publik atau eksploitasi — dokumentasikan seperlunya & lapor tertutup ke tim TI!'
  },
  {
    id: 294,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Dalam rapat evaluasi bulanan yang diikuti kantor cabang dari seluruh kabupaten secara daring, beberapa cabang kerap mengalami kendala dokumen paparan berbeda versi karena dikirim berulang kali melalui grup obrolan. Solusi kolaborasi TIK yang paling efektif Anda terapkan adalah...',
    options: {
      A: 'Mengusulkan penggunaan folder kolaborasi bersama pada penyimpanan awan resmi instansi dengan pengaturan hak akses dan penamaan versi berkas yang seragam.',
      B: 'Meminta semua cabang mengirim berkas dalam format cetak lewat kurir sebelum rapat dimulai.',
      C: 'Menyuruh satu staf lembur setiap malam untuk menggabungkan ulang semua berkas kiriman dari grup obrolan.',
      D: 'Meminta setiap cabang hanya menampilkan layar masing-masing tanpa perlu berbagi dokumen.',
      E: 'Melarang pengiriman revisi berkas meskipun ditemukan kesalahan data penting menjelang rapat.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 3, D: 4, E: 2 },
    explanation:
      'Poin 5 (A) menyelesaikan masalah versi dokumen secara permanen menggunakan kolaborasi cloud resmi dengan kontrol akses (single source of truth). Opsi D (poin 4) menghindari salah kirim di grup tetapi menyulitkan konsolidasi data antarunit.',
    tip: 'Masalah dokumen beda versi lintas cabang = satu folder cloud resmi + hak akses + penamaan versi.'
  },
  {
    id: 295,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Perangkat komputer kantor Anda memunculkan notifikasi pembaruan keamanan sistem operasi yang wajib dilakukan, namun prosesnya membutuhkan waktu sekitar 15 menit. Saat itu tidak ada layanan darurat yang terhenti, tetapi seorang rekan menyarankan menunda terus pembaruan karena dianggap mengganggu. Sikap Anda adalah...',
    options: {
      A: 'Mematikan fitur pembaruan otomatis secara permanen agar komputer tidak pernah meminta restart.',
      B: 'Menundanya sampai komputer mengalami gangguan atau terkena serangan virus.',
      C: 'Menjadwalkan pembaruan keamanan tersebut pada jeda kerja yang tidak mengganggu layanan, sambil memastikan pekerjaan sudah tersimpan rapi dan mengingatkan rekan tentang pentingnya patch keamanan.',
      D: 'Langsung melakukan pembaruan seketika meskipun sedang di tengah proses pencetakan dokumen warga.',
      E: 'Membiarkan notifikasi tersebut hingga tim TI datang memeriksa komputer satu per satu.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 3, E: 4 },
    explanation:
      'Poin 5 (C) menjaga kebersihan keamanan siber (cyber hygiene) melalui pembaruan berkala tanpa mengganggu kesinambungan layanan. Opsi E (poin 4) mengandalkan tim TI tetapi memperlambat penutupan celah keamanan rutin.',
    tip: 'Update keamanan sistem = lakukan tepat waktu di jeda aman + edukasi rekan.'
  },
  {
    id: 296,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Seorang rekan kerja mengunduh perangkat lunak bajakan (crack) dari situs tidak resmi dan berniat memasangnya di komputer kantor agar bisa mengedit video kegiatan instansi secara gratis. Tindakan Anda adalah...',
    options: {
      A: 'Mengingatkannya secara baik bahwa perangkat lunak bajakan melanggar hukum serta berisiko membawa malware ke jaringan kantor, lalu merekomendasikan alternatif perangkat lunak legal/sumber terbuka atau mengajukan lisensi resmi ke tim TI.',
      B: 'Membiarkannya memasang perangkat lunak tersebut asalkan hasilnya dipakai untuk kepentingan kantor.',
      C: 'Ikut menyalin file bajakan tersebut ke laptop kantor Anda agar pekerjaan tim seragam.',
      D: 'Memasang perangkat lunak bajakan itu hanya saat kabel jaringan internet kantor dicabut.',
      E: 'Langsung menghapus file di komputernya tanpa berbicara sepatah kata pun.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 1, D: 3, E: 4 },
    explanation:
      'Poin 5 (A) mencegah pelanggaran HAKI sekaligus ancaman malware/ransomware ke jaringan instansi sambil memberikan solusi legal (open-source/lisensi resmi). Opsi E (poin 4) mencegah risiko teknis tetapi kurang komunikatif dan tidak memberikan solusi alternatif.',
    tip: 'Software bajakan di komputer kantor = tolak karena ilegal & rawan malware + beri solusi legal/open-source/izin TI.'
  },
  {
    id: 297,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Pimpinan menugaskan Anda mengelola kanal chatbot dan pesan WhatsApp resmi layanan publik. Pada hari tertentu, pertanyaan serupa mengenai syarat layanan masuk ratusan kali sehingga balasan manual sangat lambat. Inisiatif TIK yang paling efektif Anda lakukan adalah...',
    options: {
      A: 'Menjawab pesan secara acak saja karena tidak mungkin membalas seluruh warga satu per satu.',
      B: 'Menutup sementara layanan pesan singkat dan meminta warga datang langsung ke kantor.',
      C: 'Menyusun katalog jawaban otomatis (FAQ terstruktur) untuk pertanyaan berulang pada sistem resmi instansi, sekaligus menyediakan eskalasi ke petugas langsung bagi kasus khusus warga.',
      D: 'Meminta tambahan lima pegawai baru khusus untuk mengetik balasan yang sama sepanjang hari.',
      E: 'Menyalakan pesan otomatis tunggal bahwa kantor sedang sibuk tanpa memberikan informasi syarat layanan.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 4, E: 3 },
    explanation:
      'Poin 5 (C) mengoptimalkan otomasi FAQ untuk pertanyaan berulang namun tetap menjaga sisi humanis lewat jalur eskalasi petugas untuk kasus unik. Opsi D (poin 4) menambah sumber daya secara kurang efisien padahal otomasi mampu menyelesaikannya.',
    tip: 'Otomasi layanan digital: FAQ otomatis untuk pertanyaan rutin + eskalasi manusia untuk kendala khusus.'
  },
  {
    id: 298,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Anda menemukan sebuah flashdisk tanpa pemilik tergeletak di lobi kantor pelayanan publik. Rekan Anda menyarankan mencolokkannya ke komputer kerja untuk melihat isi berkasnya supaya bisa mengetahui siapa pemiliknya. Sikap Anda yang paling aman secara TIK adalah...',
    options: {
      A: 'Langsung mencolokkannya ke komputer kerja Anda untuk mengecek nama pemiliknya.',
      B: 'Tidak mencolokkannya ke komputer kantor karena berisiko mengandung malware, melainkan menyerahkannya ke bagian keamanan/resepsionis sebagai barang temuan atau meminta tim TI memeriksa secara aman jika diperlukan.',
      C: 'Mencolokkannya ke laptop pribadi Anda di rumah saja agar komputer kantor aman.',
      D: 'Membuangnya langsung ke tempat sampah di lobi kantor.',
      E: 'Menyimpannya di laci meja Anda selama sebulan sambil menunggu ada yang mencari.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 2, D: 3, E: 4 },
    explanation:
      'Poin 5 (B) waspada terhadap serangan USB drop attack (malware via media eksternal tak dikenal) sekaligus bertanggung jawab mengembalikan barang temuan melalui mekanisme resmi. Opsi E (poin 4) aman dari malware namun menyulitkan pemilik sah menemukannya di bagian informasi.',
    tip: 'Flashdisk tak dikenal = JANGAN colok ke komputer kantor/pribadi! Serahkan ke resepsionis/keamanan atau tim TI.'
  },

  // === PROFESIONALISME (299 - 314) ===
  {
    id: 299,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda sudah merencanakan acara syukuran keluarga di rumah pada Sabtu pagi yang sudah lama dinantikan. Pada Jumat sore, terjadi bencana banjir di wilayah binaan Anda dan instansi memanggil tim reaksi cepat yang melibatkan keahlian Anda untuk bertugas di lapangan pada Sabtu pagi. Sikap Anda adalah...',
    options: {
      A: 'Mematikan ponsel sejak Jumat malam agar tidak menerima surat tugas mendadak.',
      B: 'Menolak penugasan karena hari Sabtu adalah hari libur resmi di luar jam kerja.',
      C: 'Tetap menghadiri acara keluarga hingga siang baru menyusul ke lokasi bencana jika sempat.',
      D: 'Menjelaskan urgensi tugas kemanusiaan kepada keluarga dengan penuh pengertian, menjadwalkan ulang atau mendelegasikan persiapan acara keluarga, lalu hadir penuh melaksanakan tugas dinas darurat.',
      E: 'Datang ke lokasi bencana sebentar untuk absensi lalu segera pulang ke acara keluarga.'
    },
    answer: 'D',
    scores: { A: 1, B: 2, C: 4, D: 5, E: 3 },
    explanation:
      'Poin 5 (D) menyeimbangkan komunikasi hangat terhadap keluarga dengan prioritas tertinggi pada tugas kedinasan darurat kemanusiaan. Opsi C (poin 4) masih berupaya memenuhi tugas tetapi menunda respons di saat tanggap darurat membutuhkan kehadiran segera.',
    tip: 'Dilema keluarga vs tugas darurat negara: komunikasikan baik-baik ke keluarga + utamakan tugas darurat secara penuh.'
  },
  {
    id: 300,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Atasan baru di unit kerja Anda dikenal sangat disiplin, detail, dan kerap memberikan koreksi tajam apabila dokumen laporan belum memenuhi standar tinggi yang ia tetapkan. Beberapa rekan mulai mengeluh dan menurunkan tempo kerja mereka. Sikap profesional Anda adalah...',
    options: {
      A: 'Ikut mengeluhkan gaya kepemimpinan atasan di ruang istirahat agar solidaritas sesama staf terjaga.',
      B: 'Mengajukan mutasi ke unit lain yang memiliki atasan lebih santai.',
      C: 'Mengerjakan tugas sekadarnya saja karena merasa hasil kerja tetap akan dikoreksi.',
      D: 'Mematuhi perintahnya secara kaku dengan perasaan tertekan tanpa berani berdiskusi.',
      E: 'Menjadikan standar tinggi atasan sebagai pemicu meningkatkan ketelitian diri, mempelajari poin koreksinya secara objektif, dan tetap menjaga kinerja optimal.'
    },
    answer: 'E',
    scores: { A: 2, B: 3, C: 1, D: 4, E: 5 },
    explanation:
      'Poin 5 (E) memandang ketegasan dan disiplin atasan secara dewasa sebagai sarana peningkatan mutu kompetensi diri. Opsi D (poin 4) tetap patuh bekerja namun belum mengubah koreksi menjadi bahan pembelajaran konstruktif.',
    tip: 'Atasan keras & sangat detail? Jadikan koreksinya tolok ukur upgrade kualitas kerja, bukan alasan demotivasi.'
  },
  {
    id: 301,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Saat Anda dipercaya mengelola dana kegiatan sosialisasi di lapangan, salah satu penyedia katering menawarkan untuk menuliskan nominal kuitansi lebih tinggi dari harga sebenarnya dengan dalih selisihnya bisa digunakan untuk biaya tak terduga panitia. Tindakan Anda adalah...',
    options: {
      A: 'Menyetujuinya karena selisih dana memang akan dipakai untuk kepentingan kegiatan, bukan kantong pribadi.',
      B: 'Menyetujui sebagian kecil saja agar tidak terlalu mencolok saat diaudit.',
      C: 'Mengalihkan urusan pembayaran kuitansi kepada staf lain agar Anda tidak ikut menandatangani.',
      D: 'Menolak tegas praktik penggelembungan nota (mark-up) dan meminta kuitansi ditulis sesuai transaksi riil yang sah, serta menyusun pertanggungjawaban anggaran secara transparan.',
      E: 'Membatalkan seluruh kegiatan sosialisasi karena kecewa dengan tawaran penyedia katering.'
    },
    answer: 'D',
    scores: { A: 1, B: 2, C: 3, D: 5, E: 4 },
    explanation:
      'Poin 5 (D) menegakkan integritas keuangan negara secara mutlak: menolak mark-up tanpa mengorbankan pelaksanaan kegiatan dan menuntut kuitansi riil. Opsi E (poin 4) menolak kecurangan tetapi bereaksi berlebihan hingga mengorbankan program publik.',
    tip: 'Trik Viracun: Mark-up kuitansi tetap korupsi meski dipakai untuk "kas panitia"! Wajib tulis sesuai transaksi riil.'
  },
  {
    id: 302,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Beban kerja di subbagian Anda meningkat drastis karena dua pegawai sedang cuti melahirkan secara bersamaan, sementara tenggat pelaporan kinerja triwulan tetap tidak berubah. Sebagai anggota subbagian yang tersisa, langkah profesional Anda adalah...',
    options: {
      A: 'Mengeluhkan kondisi kekurangan personel setiap rapat tanpa menyusun strategi penyelesaian.',
      B: 'Membiarkan target laporan terlewati saja karena kekurangan pegawai bukan kesalahan Anda.',
      C: 'Menuntut kedua pegawai yang cuti tetap menyelesaikan sebagian berkas dari rumah.',
      D: 'Memaksakan diri mengerjakan seluruh beban kerja sendiri tanpa memberi tahu atasan meski kualitas menurun.',
      E: 'Memetakan ulang prioritas pekerjaan bersama rekan dan atasan, menyusun pembagian beban kerja sementara yang realistis, dan menjaga mutu laporan agar tenggat tetap tercapai.'
    },
    answer: 'E',
    scores: { A: 2, B: 1, C: 3, D: 4, E: 5 },
    explanation:
      'Poin 5 (E) menunjukkan kematangan manajemen beban kerja: berkoordinasi menyusun prioritas realistis bersama tim dan atasan demi menjaga mutu serta tenggat. Opsi D (poin 4) berdedikasi tinggi namun berisiko kelelahan (burnout) dan menurunkan akurasi.',
    tip: 'Beban kerja melonjak karena tim berkurang = petakan prioritas + koordinasi bagi peran + jaga kualitas.'
  },
  {
    id: 303,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda merupakan ASN di pemerintah daerah, sedangkan kakak kandung Anda mencalonkan diri menjadi anggota legislatif pada pemilu mendatang. Ia meminta Anda sekadar membantu mendampingi saat rapat tim pemenangan di rumah orang tua pada malam hari. Sikap Anda adalah...',
    options: {
      A: 'Menolak keterlibatan dalam rapat tim pemenangan secara santun, menjelaskan aturan ketat netralitas ASN dalam pemilu, dan tetap menjaga hubungan kekeluargaan di luar urusan politik praktis.',
      B: 'Hadir saja di ruang rapat tanpa mengenakan seragam dinas dan menghindari sesi foto bersama.',
      C: 'Membantu menyusun strategi kampanye dari rumah secara diam-diam tanpa pernah hadir di pertemuan.',
      D: 'Memutus seluruh komunikasi dengan kakak kandung Anda hingga pemilu selesai.',
      E: 'Mengajukan cuti di luar tanggungan negara secara mendadak agar bisa bebas berkampanye.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 1, D: 4, E: 3 },
    explanation:
      'Poin 5 (A) mematuhi asas netralitas ASN secara konsisten (tidak terlibat rapat tim sukses meski keluarga sendiri dan di luar jam kerja) sembari tetap menjaga silaturahmi keluarga secara sehat. Opsi D (poin 4) menjaga netralitas namun berlebihan hingga memutus hubungan keluarga.',
    tip: 'Netralitas ASN berlaku 24 jam, termasuk di luar jam kerja dan saat keluarga mencalonkan diri — tolak santun urusan politik, jaga silaturahmi.'
  },
  {
    id: 304,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Saat menyusun surat keputusan penting, Anda tidak sengaja salah mengetik nomor induk salah satu penerima manfaat sehingga berkas sempat diproses ke tahap penandatanganan. Anda baru menyadarinya sebelum surat diterbitkan ke publik. Tindakan Anda adalah...',
    options: {
      A: 'Membiarkannya terbit dulu lalu mengoreksinya hanya jika penerima manfaat datang melapor.',
      B: 'Menyalahkan staf penginput data awal agar kesalahan tidak terlihat berasal dari meja Anda.',
      C: 'Segera mengonfirmasi kesalahan tersebut ke bagian penandatanganan, mengajukan perbaikan naskah sebelum diterbitkan, dan menambahkan daftar periksa (checklist) verifikasi pada alur kerja Anda.',
      D: 'Mencoret dan mengganti angkanya secara manual dengan pulpen setelah surat ditandatangani.',
      E: 'Menghapus jejak berkas digitalnya lalu membuat surat baru tanpa melapor kepada atasan.'
    },
    answer: 'C',
    scores: { A: 2, B: 1, C: 5, D: 3, E: 4 },
    explanation:
      'Poin 5 (C) menunjukkan tanggung jawab profesional penuh: segera menghentikan cacat administrasi secara transparan dan membangun mekanisme pencegahan (checklist). Opsi E (poin 4) berusaha memperbaiki dokumen sebelum terbit tetapi kurang transparan kepada atasan.',
    tip: 'Salah kerja ketahuan sebelum terbit: segera lapor/konfirmasi transparan + revisi resmi + buat checklist pencegahan.'
  },
  {
    id: 305,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Regulasi terbaru di bidang tugas Anda baru saja disahkan dan mengubah cukup banyak metode analisis teknis yang selama ini Anda pakai. Instansi belum menjadwalkan bimbingan teknis dalam waktu dekat. Sikap pengembangan kompetensi yang paling tepat adalah...',
    options: {
      A: 'Tetap menggunakan metode analisis lama hingga instansi menyelenggarakan bimbingan teknis resmi.',
      B: 'Segera mengunduh dan mempelajari regulasi baru secara mandiri, berdiskusi dengan rekan sejawat atau komunitas profesi, serta menyiapkan penyesuaian kerja agar implementasi akurat.',
      C: 'Meminta atasan menunda seluruh pekerjaan teknis sampai ada konsultan luar yang mengajar.',
      D: 'Membaca ringkasan judul peraturannya saja tanpa mendalami perubahan teknis di dalamnya.',
      E: 'Menunggu rekan lain selesai mempelajarinya baru kemudian menyalin hasil penyesuaian mereka.'
    },
    answer: 'B',
    scores: { A: 3, B: 5, C: 2, D: 1, E: 4 },
    explanation:
      'Poin 5 (B) mencerminkan ASN pembelajar sepanjang hayat (continuous learning) yang proaktif menguasai regulasi baru demi akurasi tugas. Opsi E (poin 4) tetap berupaya menyesuaikan diri namun terlalu bergantung pada inisiatif orang lain.',
    tip: 'Regulasi/standar baru terbit? Jangan tunggu diklat — pelajari mandiri + diskusikan sejawat + langsung adaptasi.'
  },
  {
    id: 306,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda mendapat tugas perjalanan dinas ke kabupaten tetangga untuk memantau proyek pembangunan selama tiga hari. Ternyata seluruh pemeriksaan dan dokumentasi lapangan selesai tuntas secara teliti pada hari kedua sore. Tindakan profesional Anda adalah...',
    options: {
      A: 'Melaporkan penyelesaian tugas kepada atasan, segera kembali ke kantor untuk menuntaskan laporan hasil pemantauan, serta menyesuaikan pertanggungjawaban biaya perjalanan dinas sesuai hari riil (at cost).',
      B: 'Tetap tinggal di hotel hingga hari ketiga sore sambil berwisata karena surat tugas berlaku tiga hari.',
      C: 'Pulang pada hari kedua sore tetapi tetap mengklaim penuh uang harian dan penginapan hari ketiga.',
      D: 'Mengulur-ulur pemeriksaan lapangan sejak hari pertama agar pasti selesai tepat pada hari ketiga.',
      E: 'Pulang ke rumah pribadi lebih awal lalu beristirahat pada hari ketiga tanpa melapor ke kantor.'
    },
    answer: 'A',
    scores: { A: 5, B: 3, C: 1, D: 4, E: 2 },
    explanation:
      'Poin 5 (A) menunjukkan akuntabilitas anggaran (prinsip at cost) sekaligus kedisiplinan kerja dengan melapor kembali dan menyusun laporan secara tepat waktu. Opsi C (poin 1) melanggar ketentuan keuangan negara, sementara D (poin 4) tidak melanggar administrasi tetapi tidak efisien.',
    tip: 'Perjalanan dinas selesai lebih cepat = lapor atasan + kembali bekerja + klaim biaya sesuai riil (at cost).'
  },
  {
    id: 307,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Seorang atasan meminta Anda mengubah kesimpulan dalam laporan hasil pemeriksaan lapangan agar proyek yang sebenarnya belum memenuhi spesifikasi teknis terlihat sudah selesai 100 persen demi mengejar serapan anggaran akhir tahun. Sikap Anda adalah...',
    options: {
      A: 'Langsung mengubah kesimpulan sesuai perintah karena ASN wajib patuh penuh kepada atasan.',
      B: 'Mengubah kesimpulan dengan syarat atasan menandatangani surat jaminan pribadi.',
      C: 'Menolak permintaan memanipulasi data secara santun namun tegas dengan memaparkan bukti objektif lapangan dan risiko hukum, serta mengusulkan langkah percepatan perbaikan proyek yang sah.',
      D: 'Mempublikasikan perintah atasan tersebut ke media massa agar menjadi perhatian publik.',
      E: 'Diam saja dan sengaja tidak mengumpulkan laporan sampai tahun anggaran berakhir.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 4, E: 3 },
    explanation:
      'Poin 5 (C) memadukan keberanian moral menjaga integritas data, etika komunikasi kepada atasan, dan tawaran solusi perbaikan sah tanpa manipulasi. Opsi D (poin 4) menentang kecurangan tetapi melewati saluran pengawasan internal resmi.',
    tip: 'Trik Sang Tutor: Perintah atasan melanggar hukum/manipulasi data = tolak santun tegas berbasis bukti + tawarkan solusi legal.'
  },
  {
    id: 308,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Di sela kesibukan pekerjaan rutin, Anda melihat peluang mengikuti sertifikasi profesi daring resmi yang sangat relevan dengan jabatan fungsional Anda, tetapi jadwal kelasnya berlangsung dua kali seminggu pada sore hari setelah jam kerja. Keputusan Anda adalah...',
    options: {
      A: 'Tidak mendaftar karena waktu setelah jam kerja sebaiknya dipakai penuh untuk bersantai.',
      B: 'Mendaftar hanya jika kantor menanggung seluruh biaya dan memberi dispensasi libur kerja.',
      C: 'Mendaftar namun sering bolos kelas dan hanya mengandalkan rekaman saat menjelang ujian.',
      D: 'Menunggu hingga mendekati masa kenaikan pangkat baru mulai mencari sertifikasi.',
      E: 'Mengikuti sertifikasi tersebut dengan komitmen penuh mengatur manajemen waktu antara tugas kantor dan belajar sore, agar peningkatan kompetensi berdampak langsung pada kualitas kerja.'
    },
    answer: 'E',
    scores: { A: 1, B: 3, C: 2, D: 4, E: 5 },
    explanation:
      'Poin 5 (E) menunjukkan inisiatif pengembangan diri berkelanjutan (self-development) tanpa mengganggu jam kerja dinas. Opsi D (poin 4) masih memiliki kesadaran pengembangan kompetensi tetapi bersifat transaksional menunggu syarat kenaikan pangkat.',
    tip: 'Pengembangan kompetensi ASN: proaktif, konsisten, tidak mengganggu jam dinas, berorientasi dampak kerja.'
  },
  {
    id: 309,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda sedang mengurus permohonan izin pribadi untuk mendampingi anak Anda yang mendadak demam tinggi di klinik pada pagi hari, tepat di hari Anda dijadwalkan menjadi narasumber rapat teknis internal pukul 10.00. Tindakan paling profesional Anda adalah...',
    options: {
      A: 'Tidak masuk kantor tanpa kabar apa pun agar bisa fokus penuh menemani anak di klinik.',
      B: 'Segera menghubungi atasan dan tim untuk menjelaskan kondisi darurat keluarga secara jujur, menyerahkan bahan paparan lengkap serta berkoordinasi dengan rekan pengganti agar rapat tetap berjalan lancar.',
      C: 'Tetap memaksa datang ke kantor sambil meninggalkan anak sendirian di klinik tanpa pendamping.',
      D: 'Meminta rapat teknis dibatalkan seluruhnya sampai anak Anda benar-benar sembuh.',
      E: 'Mengirim pesan singkat lima menit sebelum rapat dimulai bahwa Anda tidak bisa hadir.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 3, D: 2, E: 4 },
    explanation:
      'Poin 5 (B) menunjukkan profesionalisme dan tanggung jawab tinggi di tengah kondisi darurat keluarga melalui komunikasi dini, serah terima materi, dan penyiapan pengganti. Opsi E (poin 4) masih memberi kabar tetapi terlalu mendadak sehingga menyulitkan tim.',
    tip: 'Darurat keluarga saat ada agenda penting = kabari secepatnya + serahkan materi + siapkan koordinasi pengganti.'
  },
  {
    id: 310,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda mengetahui seorang rekan kerja menggunakan mobil dinas berpelat merah milik instansi pada akhir pekan untuk berlibur bersama keluarganya ke luar kota. Sikap Anda yang paling tepat adalah...',
    options: {
      A: 'Ikut meminjam mobil dinas tersebut di akhir pekan berikutnya karena dianggap hal lumrah.',
      B: 'Memotret mobil tersebut lalu mengunggahnya ke akun media sosial publik agar viral.',
      C: 'Diam saja karena Anda tidak ingin merusak hubungan pertemanan di kantor.',
      D: 'Mengingatkannya secara pribadi dan santun bahwa kendaraan dinas hanya untuk kepentingan kedinasan; jika penyalahgunaan tetap berulang, melaporkannya kepada pejabat pengelola aset atau atasan.',
      E: 'Membicarakan hal tersebut di ruang makan kantor agar pegawai lain mengetahuinya.'
    },
    answer: 'D',
    scores: { A: 1, B: 4, C: 3, D: 5, E: 2 },
    explanation:
      'Poin 5 (D) menjaga akuntabilitas barang milik negara melalui pendekatan persuasif awal dan eskalasi jalur resmi apabila berulang. Opsi B (poin 4) berani menolak penyalahgunaan aset namun mempermalukan instansi di ruang publik sebelum menempuh jalur pengawasan internal.',
    tip: 'Penyalahgunaan fasilitas/aset negara oleh rekan = ingatkan personal dulu -> jika berulang, lapor pengelola aset/atasan.'
  },
  {
    id: 311,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Menjelang akhir bulan, Anda menerima tiga tugas sekaligus: menyusun bahan rapat kepala dinas besok pagi, memverifikasi berkas pengajuan rutin warga batas lusa, dan merapikan arsip tahun lalu yang tidak mendesak. Cara Anda menyusun strategi kerja adalah...',
    options: {
      A: 'Mengerjakan arsip tahun lalu terlebih dahulu karena paling mudah dan cepat selesai.',
      B: 'Membuat skala prioritas berdasarkan urgensi dan dampak: menuntaskan bahan rapat kepala dinas lebih dulu, dilanjutkan verifikasi berkas warga sesuai tenggat, lalu menjadwalkan perapian arsip setelah tugas mendesak selesai.',
      C: 'Mengerjakan ketiganya secara bergantian setiap setengah jam agar semua terlihat berjalan.',
      D: 'Menyelesaikan bahan rapat saja lalu mengembalikan dua tugas lainnya kepada atasan.',
      E: 'Meminta lembur tanpa menyusun urutan prioritas kerja terlebih dahulu.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 3, D: 2, E: 4 },
    explanation:
      'Poin 5 (B) menerapkan matriks prioritas (penting-mendesak) secara terukur sehingga seluruh kewajiban selesai tepat waktu tanpa mengorbankan kualitas. Opsi E (poin 4) menunjukkan kesediaan bekerja keras tetapi belum menata efektivitas prioritas.',
    tip: 'Tiga tugas bentrok: urutkan berdasarkan matriks urgensi & dampak (besok pagi -> lusa -> tidak mendesak).'
  },
  {
    id: 312,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda menjadi anggota panitia seleksi penerimaan pegawai non-ASN di instansi Anda. Seorang mantan dosen yang sangat berjasa bagi kelulusan kuliah Anda menghubungi secara pribadi dan menitipkan nama keponakannya agar dibantu lolos seleksi wawancara. Sikap Anda adalah...',
    options: {
      A: 'Membantu menaikkan skor wawancaranya sedikit sebagai bentuk balas budi kepada mantan dosen.',
      B: 'Memberikan bocoran pertanyaan wawancara kepadanya agar ia bisa lolos dengan kemampuannya sendiri.',
      C: 'Menolak keras dan memutus silaturahmi dengan mantan dosen karena merasa nama baik Anda terancam.',
      D: 'Menolak permintaan titipan tersebut dengan sangat santun disertai rasa hormat, menjelaskan komitmen objektivitas seleksi, dan melaporkan potensi benturan kepentingan (conflict of interest) kepada ketua panitia bila diperlukan.',
      E: 'Menyetujui tetap menguji keponakannya secara objektif tanpa memberi tahu panitia lain tentang hubungan kedekatan tersebut.'
    },
    answer: 'D',
    scores: { A: 1, B: 2, C: 3, D: 5, E: 4 },
    explanation:
      'Poin 5 (D) menerapkan tata kelola anti-benturan kepentingan secara paripurna: menolak titipan dengan hormat dan mendeklarasikan potensi konflik kepentingan kepada ketua panitia. Opsi E (poin 4) berniat objektif namun rentan menimbulkan keraguan integritas jika tidak dideklarasikan.',
    tip: 'Trik Sang Tutor: Hadapi potensi konflik kepentingan (keluarga/guru/kenalan ikut seleksi) = tolak santun + deklarasikan ke ketua panitia.'
  },
  {
    id: 313,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Dalam evaluasi semesteran, unit kerja Anda gagal mencapai salah satu indikator kinerja utama karena keterlambatan pengumpulan data dari beberapa pihak, termasuk sebagian kecil keterlambatan dari meja kerja Anda. Saat pimpinan menanyakan penyebabnya dalam rapat, sikap Anda adalah...',
    options: {
      A: 'Mengakui secara jujur porsi keterlambatan dari bagian Anda tanpa mencari kambing hitam, memaparkan penyebab objektifnya, dan langsung mengusulkan perbaikan jadwal pemantauan agar tidak terulang.',
      B: 'Hanya menyoroti keterlambatan dari unit lain agar kinerja pribadi Anda terlihat aman.',
      C: 'Diam saja sepanjang rapat dan berharap pimpinan tidak menanyakan rincian per bagian.',
      D: 'Mengakui kesalahan sambil menyalahkan tingginya target yang ditetapkan pimpinan.',
      E: 'Meminta maaf berulang kali tanpa menawarkan solusi perbaikan untuk semester berikutnya.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 2, D: 3, E: 4 },
    explanation:
      'Poin 5 (A) menunjukkan akuntabilitas sejati: berani mengakui andil kekurangan diri secara ksatria diikuti solusi sistemik untuk periode berikutnya. Opsi E (poin 4) berani meminta maaf namun berhenti pada penyesalan tanpa rencana perbaikan.',
    tip: 'Akuntabilitas profesional = akui porsi salah + jangan kambing hitamkan pihak lain + bawa solusi konkret.'
  },
  {
    id: 314,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Di luar jam kerja, Anda memiliki keahlian desain grafis yang sering diminta oleh kenalan untuk proyek sampingan berbayar. Suatu hari klien pribadi meminta revisi mendesak pada pukul 10.00 pagi saat Anda sedang bertugas di kantor dengan beban kerja normal. Tindakan Anda adalah...',
    options: {
      A: 'Segera mengerjakan revisi klien pribadi memakai komputer kantor mumpung atasan sedang rapat.',
      B: 'Meminta izin ke toilet cukup lama untuk mengedit desain melalui ponsel pribadi.',
      C: 'Meminta rekan kerja menggantikan tugas kantor Anda sebentar agar Anda bisa mengurus klien.',
      D: 'Mengerjakan revisi tersebut saat jam makan siang memakai fasilitas perangkat lunak berlisensi milik kantor.',
      E: 'Menolak mengerjakan urusan pribadi pada jam kerja dan menyampaikan kepada klien bahwa revisi baru dapat dikerjakan setelah jam dinas berakhir menggunakan perangkat pribadi Anda sendiri.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
    explanation:
      'Poin 5 (E) memisahkan secara tegas antara jam dinas serta fasilitas negara dengan aktivitas pribadi di luar jam kerja. Opsi D (poin 4) menghormati jam kerja tetapi tetap keliru menggunakan fasilitas berlisensi milik kantor untuk bisnis pribadi.',
    tip: 'Pekerjaan sampingan halal di luar jam dinas? Wajib di luar jam kerja DAN tidak boleh pakai perangkat/lisensi kantor.'
  },

  // === ANTI RADIKALISME (315 - 330) ===
  {
    id: 315,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Seorang rekan kerja yang sebelumnya dikenal ramah mulai berubah sikap menjadi sangat tertutup, menolak menghadiri kegiatan lintas agama di kantor, dan sempat melontarkan pernyataan bahwa ASN yang bekerja di sistem pemerintahan saat ini tidak sesuai keyakinannya. Tindakan paling tepat yang Anda lakukan adalah...',
    options: {
      A: 'Mengucilkannya dari pergaulan kantor agar pahamnya tidak menular ke pegawai lain.',
      B: 'Membiarkannya saja karena keyakinan pribadi tidak perlu dicampuri selama pekerjaannya selesai.',
      C: 'Mendekatinya secara empatik untuk tabayyun dan berdialog sejuk mengenai keselarasan nilai agama dengan pengabdian kepada negara, sekaligus berkoordinasi dengan atasan atau tim pembinaan pegawai sesuai prosedur.',
      D: 'Menuduhnya secara terbuka di grup kantor telah terpapar paham radikal.',
      E: 'Melaporkannya langsung ke media sosial agar instansi segera memecatnya.'
    },
    answer: 'C',
    scores: { A: 3, B: 2, C: 5, D: 4, E: 1 },
    explanation:
      'Poin 5 (C) mengedepankan deteksi dini yang humanis melalui tabayyun/dialog sejuk sekaligus eskalasi pembinaan resmi agar tidak membiarkan benih radikalisme maupun main hakim sendiri. Opsi D (poin 4) peduli bahaya intoleransi tetapi cara melabelinya di depan umum justru kontraproduktif.',
    tip: 'Trik Viracun Anti Radikalisme: Jangan pasif (poin rendah) dan jangan main hakim sendiri! Rumus poin 5 = Tabayyun/dialog sejuk + jalur resmi pembinaan.'
  },
  {
    id: 316,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Beredar video suntingan di grup alumni sekolah Anda yang menarasikan seolah-olah rumah ibadah salah satu agama diserang oleh kelompok agama lain, disertai ajakan membalas secara fisik. Beberapa anggota grup mulai terpancing emosi dan hendak menyebarkannya lebih luas. Langkah cepat Anda adalah...',
    options: {
      A: 'Ikut membagikan video tersebut dengan tambahan kalimat "semoga tidak benar" agar cepat dicek orang lain.',
      B: 'Segera menelusuri klarifikasi dari sumber resmi (kepolisian/Kominfo/media kredibel), membagikan fakta pelurusan dengan bahasa menyejukkan di grup, dan mengimbau semua anggota menahan diri dari provokasi SARA.',
      C: 'Menghapus video dari ponsel Anda lalu membisukan notifikasi grup tanpa berkomentar.',
      D: 'Memarahi pengirim video dengan kata-kata kasar dan memintanya keluar dari grup.',
      E: 'Keluar dari grup alumni seketika agar ponsel Anda bersih dari berita provokatif.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 4, D: 2, E: 3 },
    explanation:
      'Poin 5 (B) memutus rantai hoaks provokatif SARA secara aktif melalui verifikasi sumber resmi dan pesan penyejuk agar tidak terjadi konflik horizontal. Opsi C (poin 4) tidak ikut menyebarkan hoaks namun pasif saat orang lain sedang terprovokasi.',
    tip: 'Hoaks provokatif SARA di grup: Cek fakta sumber resmi + luruskan dengan bahasa sejuk + redam emosi.'
  },
  {
    id: 317,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Pada saat peringatan Hari Lahir Pancasila di kantor, Anda melihat seorang pegawai baru sengaja tidak menyanyikan lagu Indonesia Raya dan mencoret-coret materi pembinaan ideologi Pancasila di mejanya sambil bergumam merendahkan dasar negara. Sikap Anda adalah...',
    options: {
      A: 'Membiarkannya karena mungkin ia sedang memiliki masalah pribadi.',
      B: 'Merekam aksinya secara diam-diam lalu menyebarkannya ke internet.',
      C: 'Langsung memarahinya di ruang upacara hingga menjadi tontonan seluruh peserta.',
      D: 'Mengingatkannya singkat setelah upacara tanpa perlu menindaklanjuti lebih lanjut.',
      E: 'Mengajaknya berbicara empat mata secara tenang untuk memahami latar belakang sikapnya dan meluruskan komitmen ASN terhadap Pancasila, lalu melaporkan kejadian tersebut kepada atasan pembina kepegawaian sesuai aturan.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
    explanation:
      'Poin 5 (E) menggabungkan klarifikasi personal yang tenang dengan pelaporan jalur pembinaan resmi mengingat merendahkan dasar negara menyangkut kesetiaan inti ASN. Opsi D (poin 4) sudah menegur namun kurang menjamin pembinaan terukur dari instansi.',
    tip: 'Penolakan simbol negara/Pancasila oleh ASN: klarifikasi tenang + lapor ke pembina kepegawaian sesuai prosedur.'
  },
  {
    id: 318,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Di lingkungan tempat tinggal Anda, sekelompok warga memprotes rencana renovasi rumah ibadah umat agama minoritas yang sebenarnya telah mengantongi izin resmi sesuai peraturan pemerintah. Suasana pertemuan warga mulai memanas. Peran Anda sebagai ASN yang hadir dalam forum tersebut adalah...',
    options: {
      A: 'Mendukung penolakan warga mayoritas agar Anda tetap diterima di lingkungan perumahan.',
      B: 'Pulang lebih awal dari pertemuan warga agar tidak dimintai pendapat.',
      C: 'Menyampaikan pandangan secara tenang dan menyejukkan tentang jaminan konstitusi kebebasan beribadah, mengajak semua pihak menghormati izin resmi, dan mendorong dialog bersama FKUB serta aparat setempat.',
      D: 'Memaksakan renovasi tetap jalan tanpa perlu mengajak dialog warga yang keberatan.',
      E: 'Mengusulkan agar perizinan yang sudah sah dibatalkan demi ketenangan sementara.'
    },
    answer: 'C',
    scores: { A: 1, B: 3, C: 5, D: 4, E: 2 },
    explanation:
      'Poin 5 (C) menegakkan prinsip moderasi beragama, konstitusi, dan penyelesaian damai melalui dialog bersama Forum Kerukunan Umat Beragama (FKUB) serta aparat. Opsi D (poin 4) membela hak hukum namun berisiko memicu gesekan tanpa jembatan dialog.',
    tip: 'Sengketa toleransi/rumah ibadah berizin: tegakkan konstitusi + dialog sejuk + libatkan FKUB & aparat resmi.'
  },
  {
    id: 319,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Anda tergabung dalam panitia kegiatan kerohanian di kantor. Salah satu panitia mengusulkan mengundang penceramah yang populer di media sosial, namun setelah ditelusuri penceramah tersebut beberapa kali menyampaikan materi yang mendiskreditkan kelompok agama lain dan mempertentangkan agama dengan Pancasila. Sikap Anda adalah...',
    options: {
      A: 'Tetap mengundangnya karena popularitasnya akan membuat jumlah peserta kajian membeludak.',
      B: 'Diam saja saat rapat panitia karena tidak ingin dianggap kurang religius oleh rekan lain.',
      C: 'Langsung membatalkan seluruh kegiatan kerohanian di kantor secara sepihak.',
      D: 'Menyampaikan hasil penelusuran secara objektif dan santun dalam rapat panitia, lalu mengusulkan narasumber yang berkompeten, moderat, dan sejalan dengan semangat kebangsaan serta kerukunan.',
      E: 'Mengundangnya dengan syarat panitia melarangnya membahas topik kebangsaan saat ceramah.'
    },
    answer: 'D',
    scores: { A: 1, B: 2, C: 3, D: 5, E: 4 },
    explanation:
      'Poin 5 (D) mencegah infiltrasi narasi intoleran di ruang instansi secara preventif, berbasis data objektif, dan tetap menyukseskan kegiatan kerohanian dengan narasumber moderat. Opsi E (poin 4) mencoba membatasi materi namun tetap menyisakan risiko besar di panggung resmi pemerintah.',
    tip: 'Kajian/ceramah di instansi pemerintah: kurasi narasumber objektif -> pilih yang moderat, kompeten, dan pro-NKRI.'
  },
  {
    id: 320,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Seorang warga penerima layanan di kantor Anda tiba-tiba menempelkan stiker bertuliskan slogan ormas terlarang yang bertentangan dengan Pancasila pada papan pengumuman ruang tunggu pelayanan publik. Tindakan Anda yang paling tepat adalah...',
    options: {
      A: 'Menghampirinya dengan tenang untuk mengingatkan bahwa ruang layanan publik harus steril dari atribut kelompok terlarang, menertibkan stiker tersebut bersama petugas keamanan, dan melaporkan kejadiannya kepada atasan sesuai prosedur.',
      B: 'Membiarkan stiker tersebut menempel selama tidak menutupi informasi jadwal layanan.',
      C: 'Menangkap dan menahan warga tersebut secara paksa di ruang pelayanan bersama pengunjung lain.',
      D: 'Menunggu warga tersebut pulang dulu lalu melepas stiker tanpa melaporkan kejadiannya.',
      E: 'Berdebat panjang dengan warga tersebut di tengah ruang tunggu hingga antrean terhenti.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 2, D: 4, E: 3 },
    explanation:
      'Poin 5 (A) bertindak cepat mensterilkan ruang publik secara tertib bersama keamanan tanpa main hakim sendiri serta mendokumentasikan laporan resmi. Opsi D (poin 4) membersihkan atribut tetapi melewatkan edukasi tenang dan deteksi dini ke atasan.',
    tip: 'Atribut ormas terlarang di kantor: tertibkan tenang bersama keamanan + hindari main hakim sendiri + lapor atasan.'
  },
  {
    id: 321,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Seorang remaja di dekat rumah Anda menceritakan bahwa ia baru diajak bergabung ke grup percakapan rahasia di internet yang mengajarkan bahwa berbuat baik kepada tetangga berbeda keyakinan adalah perbuatan terlarang dan negara harus diganti dengan sistem lain. Sebagai ASN yang dipercaya keluarganya, tindakan Anda adalah...',
    options: {
      A: 'Memarahi remaja tersebut habis-habisan dan menyuruhnya langsung menghapus semua akun media sosialnya.',
      B: 'Menganggap hal itu sekadar fase pencarian jati diri remaja yang akan hilang sendiri.',
      C: 'Mendengarkan ceritanya tanpa menghakimi, memberikan pemahaman moderat yang ramah tentang nilai persaudaraan kebangsaan, mengajak orang tuanya berdialog secara bijak, serta melaporkan indikasi rekrutmen ekstrem tersebut ke pihak berwenang.',
      D: 'Menceritakan hal tersebut kepada seluruh tetangga agar mereka menjauhi remaja tersebut.',
      E: 'Hanya menasihatinya singkat untuk keluar dari grup tanpa melibatkan orang tua maupun pihak terkait.'
    },
    answer: 'C',
    scores: { A: 2, B: 1, C: 5, D: 3, E: 4 },
    explanation:
      'Poin 5 (C) menyelamatkan generasi muda dari radikalisasi daring melalui pendekatan empatik-edukatif, pelibatan orang tua, dan pelaporan jaringan perekrut ke pihak berwenang. Opsi E (poin 4) belum melindungi remaja lain dari jaringan perekrut yang masih aktif.',
    tip: 'Indikasi perekrutan radikal pada anak muda: dengar tanpa menghakimi + edukasi moderat + libatkan orang tua + lapor berwenang.'
  },
  {
    id: 322,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Dalam diskusi daring forum pegawai, seorang peserta menyebarkan narasi bahwa budaya lokal dan tradisi kesenian Nusantara bertentangan dengan nilai modern serta tidak layak dilestarikan oleh negara. Respons paling tepat Anda sebagai ASN berwawasan moderat adalah...',
    options: {
      A: 'Menanggapi secara santun berbasis fakta bahwa budaya lokal adalah jati diri bangsa yang memperkaya persatuan dalam semboyan Bhinneka Tunggal Ika serta selaras dengan nilai kebangsaan.',
      B: 'Menyerang latar belakang pribadi peserta tersebut agar ia malu mengemukakan pendapat lagi.',
      C: 'Mengusulkan kepada admin forum agar akun peserta tersebut dihapus tanpa penjelasan.',
      D: 'Menyetujui pendapatnya sebagian supaya diskusi cepat selesai.',
      E: 'Membiarkan opini ekstrem tersebut bergulir tanpa tanggapan penyeimbang.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 3, D: 2, E: 4 },
    explanation:
      'Poin 5 (A) menampilkan indikator moderasi beragama dan kebangsaan berupa penerimaan terhadap tradisi lokal (akomodatif terhadap budaya) melalui narasi penyeimbang yang santun. Opsi E (poin 4) menghindari perdebatan namun tidak menghadirkan counter-narrative kebangsaan.',
    tip: 'Empat pilar moderasi beragama: komitmen kebangsaan, toleransi, anti kekerasan, dan ramah budaya lokal!'
  },
  {
    id: 323,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Anda diminta atasan meninjau koleksi buku di pojok baca ruang tunggu pelayanan kantor. Anda menemukan tiga buku sumbangan anonim yang isinya secara terselubung menyebarkan kebencian terhadap golongan tertentu dan meragukan keabsahan NKRI. Langkah Anda adalah...',
    options: {
      A: 'Membiarkannya di rak karena masyarakat dianggap sudah dewasa untuk memilih bacaan sendiri.',
      B: 'Membakar buku-buku tersebut di halaman belakang kantor tanpa memberi tahu siapa pun.',
      C: 'Menyimpannya di rumah Anda sendiri agar tidak dibaca pengunjung kantor.',
      D: 'Menarik sementara buku tersebut dari rak publik, mencatat temuan secara objektif, melaporkannya kepada atasan untuk ditindaklanjuti sesuai prosedur, serta menerapkan kurasi bagi setiap buku sumbangan ke depan.',
      E: 'Memasang stiker peringatan pada sampul buku lalu tetap memajangnya di ruang tunggu.'
    },
    answer: 'D',
    scores: { A: 1, B: 3, C: 2, D: 5, E: 4 },
    explanation:
      'Poin 5 (D) menghentikan penyebaran literatur intoleran di fasilitas negara secara tertib dan akuntabel sekaligus mencegah terulangnya kejadian melalui SOP kurasi sumbangan buku. Opsi B (poin 3) bertindak sepihak tanpa pencatatan dan evaluasi sistem.',
    tip: 'Literatur/konten intoleran di fasilitas instansi: amankan segera + lapor resmi + buat mekanisme kurasi preventif.'
  },
  {
    id: 324,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Saat terjadi aksi terorisme di sebuah kota lain, sejumlah rekan di kantor mulai saling curiga terhadap pegawai yang berpenampilan religius tertentu meskipun tidak pernah menunjukkan perilaku menyimpang sedikit pun. Sikap Anda menghadapi stigma tersebut adalah...',
    options: {
      A: 'Ikut menjaga jarak dari pegawai tersebut demi kewaspadaan pribadi.',
      B: 'Mengingatkan rekan-rekan dengan tenang agar tidak menggeneralisasi atau menghakimi seseorang berdasarkan penampilan fisik maupun agama, karena terorisme tidak mewakili agama mana pun dan penilaian harus berbasis fakta perilaku.',
      C: 'Meminta pegawai yang dicurigai tersebut mengubah penampilannya agar suasana kantor tenang.',
      D: 'Diam saja agar Anda tidak dituduh membela kelompok tertentu.',
      E: 'Melaporkan kecurigaan rekan-rekan tersebut kepada aparat meski tanpa bukti apa pun.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 4, E: 3 },
    explanation:
      'Poin 5 (B) menjaga objektivitas dan anti-diskriminasi: waspada radikalisme harus berbasis bukti perilaku dan paham kekerasan, bukan stereotip penampilan atau agama. Opsi D (poin 4) tidak ikut menstigma tetapi gagal meluruskan prasangka yang memecah belah tim.',
    tip: 'Trik Sang Tutor: Anti radikalisme BUKAN berarti menstigma penampilan keagamaan! Tolak generalisasi, nilai objektif berbasis fakta perilaku.'
  },
  {
    id: 325,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Seorang kenalan lama mengajak Anda bergabung dalam komunitas daring "kajian kebangkitan" yang tertutup. Setelah Anda amati undangannya, komunitas tersebut melarang anggotanya tunduk pada hukum positif Indonesia dan meminta kesetiaan penuh hanya pada pemimpin kelompoknya. Sikap Anda adalah...',
    options: {
      A: 'Bergabung sementara untuk melihat siapa saja pegawai lain yang ikut di dalamnya.',
      B: 'Mengabaikan undangan tersebut tanpa memberi penjelasan apa pun kepada kenalan Anda.',
      C: 'Meneruskan undangan tersebut ke grup kantor agar teman-teman tahu ada kelompok aneh.',
      D: 'Memblokir kontaknya sambil memaki pilihan kelompok yang ia ikuti.',
      E: 'Menolak ajakan secara tegas dan santun dengan menjelaskan komitmen Anda terhadap NKRI dan hukum negara, mengajak kenalan Anda berdiskusi kritis, serta melaporkan indikasi penyebaran paham anti-NKRI tersebut ke kanal resmi.'
    },
    answer: 'E',
    scores: { A: 2, B: 4, C: 1, D: 3, E: 5 },
    explanation:
      'Poin 5 (E) menunjukkan keteguhan ideologi ASN disertai sikap persuasif menyadarkan kenalan dan langkah deteksi dini lewat kanal resmi. Opsi B (poin 4) melindungi diri sendiri tetapi membiarkan kenalan dan potensi korban lain tetap terjerumus.',
    tip: 'Ajakan masuk kelompok anti-NKRI/eksklusif: Tolak tegas santun + ajak berpikir kritis + lapor kanal resmi.'
  },
  {
    id: 326,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Di sebuah desa binaan Anda, beredar selebaran gelap yang menuduh program vaksinasi dan bantuan pendidikan pemerintah sebagai agenda tersembunyi untuk merusak akidah masyarakat sehingga banyak warga menolak layanan pemerintah. Langkah paling tepat Anda sebagai ASN pembina wilayah adalah...',
    options: {
      A: 'Membiarkan warga menolak karena manfaat program hanya dirasakan oleh mereka yang mau.',
      B: 'Menarik seluruh program pemerintah dari desa tersebut sebagai bentuk sanksi sosial.',
      C: 'Memaksa warga tetap mengikuti program dengan ancaman pencabutan seluruh bantuan sosial.',
      D: 'Berkoordinasi dengan tokoh agama moderat, tokoh masyarakat, dan aparat setempat untuk meluruskan disinformasi secara dialogis, transparan, dan menelusuri sumber selebaran melalui jalur resmi.',
      E: 'Membagikan selebaran tandingan secara diam-diam pada malam hari.'
    },
    answer: 'D',
    scores: { A: 1, B: 2, C: 3, D: 5, E: 4 },
    explanation:
      'Poin 5 (D) mematahkan propaganda anti-negara secara kolaboratif bersama tokoh agama dan masyarakat setempat sambil menyerahkan penelusuran pelaku ke jalur hukum resmi. Opsi E (poin 4) berupaya meluruskan tetapi tidak membangun kepercayaan lewat dialog terbuka.',
    tip: 'Propaganda anti-pemerintah di masyarakat: gandeng tokoh agama/adat moderat + dialog terbuka + proses hukum jalur resmi.'
  },
  {
    id: 327,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Rekan kerja satu tim Anda sering mengunggah status media sosial pribadi yang menyalahkan kelompok agama lain atas setiap masalah ekonomi negara dan menyukai komentar bernada kebencian. Padahal pada profil media sosialnya tercantum jelas nama instansi tempat kalian bekerja. Tindakan Anda adalah...',
    options: {
      A: 'Berhenti mengikuti (unfollow) akunnya saja supaya Anda tidak terganggu saat membuka media sosial.',
      B: 'Membalas statusnya di kolom komentar publik dengan perdebatan panjang.',
      C: 'Menangkap layar seluruh unggahannya lalu menyebarkannya ke akun gosip publik.',
      D: 'Membiarkannya karena unggahan tersebut dibuat menggunakan akun pribadi di luar jam kantor.',
      E: 'Mengingatkannya secara pribadi dan santun tentang etika bermedia sosial ASN serta bahaya ujaran kebencian bagi persatuan; jika tetap berlanjut, menyampaikannya melalui mekanisme pembinaan atasan.'
    },
    answer: 'E',
    scores: { A: 4, B: 3, C: 1, D: 2, E: 5 },
    explanation:
      'Poin 5 (E) menerapkan pembinaan bertahap terhadap pelanggaran kode etik ASN di ruang digital: tegur personal santun dulu, lalu eskalasi ke atasan jika tetap berulang. Opsi A (poin 4) menghindari paparan negatif pribadi namun membiarkan risiko radikalisasi dan citra instansi terus tergerus.',
    tip: 'Rekan ASN tebar ujaran kebencian di medsos: ingatkan personal (kode etik ASN) -> jika berulang, lapor jalur pembinaan.'
  },
  {
    id: 328,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Pada saat Anda bertugas menjadi panitia peringatan HUT Kemerdekaan RI di lingkungan RT, sekelompok warga baru menolak memasang bendera Merah Putih di depan rumah mereka dan mengajak warga blok lain melakukan hal serupa. Cara penanganan terbaik yang mencerminkan semangat Anti Radikalisme adalah...',
    options: {
      A: 'Menggerakkan warga lain mendatangi rumah mereka beramai-ramai untuk memasang bendera secara paksa.',
      B: 'Berkoordinasi dengan pengurus RT/RW untuk mendatangi mereka secara kekeluargaan guna tabayyun memahami alasannya, mengedukasi makna cinta tanah air secara sejuk, dan melaporkan ke kelurahan/aparat pembina wilayah jika ditemukan indikasi paham anti-NKRI.',
      C: 'Membiarkan saja sepanjang mereka tetap membayar iuran kebersihan lingkungan setiap bulan.',
      D: 'Mengeluarkan mereka dari grup informasi warga RT sebagai bentuk hukuman.',
      E: 'Melaporkan mereka ke media lokal agar rumah mereka disorot kamera berita.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 3, D: 4, E: 2 },
    explanation:
      'Poin 5 (B) menghindari tindakan main hakim sendiri (Opsi A) sekaligus menghindari sikap acuh (Opsi C), dengan memadukan tabayyun kekeluargaan bersama RT/RW dan pelaporan berjenjang ke aparat pembina wilayah. Opsi D (poin 4) memberi sanksi sosial namun justru mendorong mereka semakin eksklusif.',
    tip: 'Warga tolak pasang bendera Merah Putih: jangan paksa/hakimi ramai-ramai! Tabayyun bareng RT/RW + edukasi sejuk + lapor pembina wilayah jika anti-NKRI.'
  },
  {
    id: 329,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Instansi Anda menerima keluhan dari masyarakat mengenai materi pelatihan pemberdayaan pemuda yang disusun salah satu mitra eksternal karena memuat kutipan tokoh ekstrem yang membenarkan kekerasan atas nama perubahan sosial. Sebagai penanggung jawab kerja sama, langkah Anda adalah...',
    options: {
      A: 'Tetap melanjutkannya karena biaya cetak modul pelatihan sudah terlanjur dibayar lunas.',
      B: 'Menutup mata terhadap satu paragraf kutipan tersebut selama sisa materi lainnya bagus.',
      C: 'Segera menangguhkan distribusi modul bermasalah tersebut, melakukan klarifikasi objektif dengan pihak mitra, merevisi materi agar sejalan dengan nilai Pancasila dan anti-kekerasan, serta mengevaluasi kelayakan kerja sama bersama pimpinan.',
      D: 'Meminta peserta pelatihan merobek sendiri halaman yang bermasalah saat acara berlangsung.',
      E: 'Menyalahkan staf percetakan agar tim Anda terbebas dari tanggung jawab.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 4, E: 3 },
    explanation:
      'Poin 5 (C) bertindak tegas mencegah diseminasi narasi pembenaran kekerasan melalui penghentian sementara, klarifikasi, revisi materi sesuai Pancasila, dan evaluasi mitra bersama pimpinan. Opsi D (poin 4) berusaha menghilangkan konten tetapi terkesan tidak profesional dan tanpa evaluasi kemitraan.',
    tip: 'Konten ekstrem menyusup di program instansi = hentikan distribusi + klarifikasi & revisi + evaluasi mitra bersama pimpinan.'
  },
  {
    id: 330,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Sebagai ASN yang baru ditempatkan di lingkungan masyarakat heterogen, Anda ingin berkontribusi memperkuat daya tahan sosial terhadap paham intoleran dan radikalisme secara berkelanjutan tanpa terkesan menggurui warga. Inisiatif yang paling tepat adalah...',
    options: {
      A: 'Aktif berbaur dalam kegiatan sosial lintas warga, menggagas ruang silaturahmi dan dialog kebangsaan yang inklusif bersama tokoh masyarakat serta pemuda, dan menjadi teladan sikap moderat dalam keseharian.',
      B: 'Membagikan pamflet ancaman hukuman pidana terorisme ke setiap rumah warga setiap bulan.',
      C: 'Hanya bergaul dengan sesama ASN di perumahan agar perilaku Anda tetap terjaga.',
      D: 'Memasang spanduk besar larangan radikalisme di depan rumah pribadi Anda tanpa pernah ikut kegiatan warga.',
      E: 'Mengawasi gerak-gerik setiap warga baru secara diam-diam dan mencurigai aktivitas mereka.'
    },
    answer: 'A',
    scores: { A: 5, B: 3, C: 2, D: 4, E: 1 },
    explanation:
      'Poin 5 (A) membangun ketahanan sosial anti-radikalisme secara organik lewat keteladanan moderat, silaturahmi lintas warga, dan dialog inklusif bersama tokoh serta pemuda. Opsi D (poin 4) menyuarakan pesan positif tetapi simbolis semata tanpa keterlibatan sosial nyata.',
    tip: 'Pencegahan radikalisme terbaik di masyarakat: teladan sikap moderat + silaturahmi inklusif + kolaborasi tokoh & pemuda.'
  }
];
