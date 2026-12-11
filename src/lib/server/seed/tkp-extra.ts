import type { QuestionSeed } from '../../types';

export const TKP_EXTRA_QUESTIONS: QuestionSeed[] = [
  // === PELAYANAN PUBLIK (241 - 256) ===
  {
    id: 241,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Loket sudah tutup lima belas menit lalu dan rekap kasir baru saja selesai. Tiba-tiba seorang warga datang terengah-engah membawa berkas surat keterangan darurat untuk syarat rawat inap orang tuanya malam itu juga. Apa langkah paling tepat Anda?',
    options: {
      A: 'Menolak dengan sopan sambil menjelaskan bahwa jam operasional kantor sudah berakhir dan sistem kasir telanjur ditutup sehingga tidak bisa dibuka lagi.',
      B: 'Dengarkan keluhannya, cek kelengkapan berkas, lalu hubungi atasan atau petugas jaga untuk mencari jalur layanan darurat resmi.',
      C: 'Langsung menerbitkan surat secara manual tanpa pencatatan sistem agar warga bisa segera pulang mengurus rumah sakit.',
      D: 'Memintanya kembali paling awal besok pagi dan menjanjikan nomor antrean pertama agar berkasnya langsung diproses begitu loket buka.',
      E: 'Menyarankannya menghubungi pihak rumah sakit malam ini supaya meminta kelonggaran batas waktu pengumpulan dokumen.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 4, E: 3 },
    explanation:
      'Pilihan B paling pas karena tetap berempati pada situasi mendesak sambil menjaga aturan lewat koordinasi atasan atau petugas jaga. Pilihan D ramah, tetapi menunda kebutuhan rawat inap malam itu, sedangkan C berisiko melanggar tertib pencatatan.',
    tip: 'Saat ada warga darurat di luar jam loket, jangan langsung menolak dan jangan pula menerbitkan surat tanpa pencatatan. Cek berkasnya dulu, lalu tanyakan prosedur darurat ke atasan.'
  },
  {
    id: 242,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Sejak pagi AC di ruang tunggu puskesmas mati sehingga ruangan terasa pengap. Beberapa ibu hamil dan balita mulai gelisah, padahal teknisi baru bisa datang siang nanti. Tindakan mana yang sebaiknya Anda ambil?',
    options: {
      A: 'Memasang pengumuman permintaan maaf di pintu masuk lalu kembali bekerja di dalam ruangan staf yang masih dingin.',
      B: 'Meminta warga yang tidak tahan panas menunggu di teras luar gedung sampai nomor antreannya dipanggil petugas.',
      C: 'Menghentikan sementara seluruh layanan sampai teknisi selesai memperbaiki AC supaya tidak ada warga yang mengeluh kepanasan.',
      D: 'Buka ventilasi, pasang kipas angin cadangan, sediakan air minum, lalu dahulukan antrean ibu hamil dan balita di sudut paling sejuk.',
      E: 'Segera membuat laporan kerusakan resmi ke bagian umum dan menunggu tindak lanjut dari teknisi mereka sesuai alur kantor.'
    },
    answer: 'D',
    scores: { A: 2, B: 1, C: 3, D: 5, E: 4 },
    explanation:
      'Di situasi ini, D unggul karena langsung mengurangi ketidaknyamanan di tempat dan melindungi kelompok rentan. Pilihan E memang benar secara prosedur pelaporan, tetapi membiarkan warga kepanasan tanpa penanganan cepat.',
    tip: 'Kalau fasilitas layanan rusak, jangan berhenti di melapor saja. Lakukan perbaikan darurat di tempat dan prioritaskan kelompok rentan.'
  },
  {
    id: 243,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Ketika jaga di meja pelayanan terpadu, Anda melihat rekan loket sebelah melayani warga dengan muka masam, bicara ketus, dan sesekali asyik membalas chat pribadi. Warga itu jadi serba canggung dan ragu bertanya. Bagaimana sikap Anda?',
    options: {
      A: 'Bantu jelaskan info yang dibutuhkan warga dengan ramah, lalu ingatkan rekan Anda empat mata saat loket sudah sepi.',
      B: 'Menegur rekan kerja tersebut dengan suara lantang di depan warga supaya ia segera sadar dan memperbaiki sikapnya saat itu juga.',
      C: 'Membiarkannya saja karena tiap petugas punya tanggung jawab di loket masing-masing dan tidak enak mencampuri urusan orang lain.',
      D: 'Langsung melaporkan sikapnya ke kepala kantor hari itu juga agar bagian kepegawaian memberi surat peringatan resmi.',
      E: 'Meminta maaf kepada warga atas sikap rekan Anda di depan antrean lain supaya citra kantor tetap terjaga, tanpa menegur rekan itu.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 1, D: 4, E: 3 },
    explanation:
      'Jawaban terbaik ada di A: warga langsung mendapat informasi yang jelas, sementara rekan tetap diingatkan tanpa dipermalukan di depan umum. Pilihan D langsung naik ke kepala kantor sebelum menegur rekan secara pribadi, dan warga saat itu tetap terabaikan.',
    tip: 'Bila rekan melayani kurang ramah, bantu dulu warga yang sedang bingung, baru bicara empat mata dengan rekan setelah suasana tenang.'
  },
  {
    id: 244,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Kantor Anda mewajibkan pendaftaran izin usaha lewat aplikasi ponsel. Pagi ini seorang pedagang pasar lanjut usia datang membawa ponsel lama yang tidak bisa memasang aplikasi tersebut dan mengaku bingung soal pendaftaran online. Apa yang Anda lakukan?',
    options: {
      A: 'Menjelaskan bahwa aturan baru wajib diikuti seluruh pemohon sehingga beliau harus mengganti ponselnya dulu sebelum mendaftar.',
      B: 'Menyarankannya memakai jasa orang luar yang biasa mangkal di depan kantor supaya urusan pendaftarannya cepat selesai.',
      C: 'Memintanya pulang dulu untuk meminta tolong anak atau cucunya di rumah agar mendaftarkan lewat ponsel mereka.',
      D: 'Memberinya lembar panduan cetak berisi langkah mengunduh dan mengisi formulir aplikasi untuk dipelajari sendiri di rumah.',
      E: 'Arahkan beliau ke meja pendampingan kantor, lalu bantu input pendaftarannya sesuai data asli dengan sabar.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 4, D: 3, E: 5 },
    explanation:
      'Pilihan E membantu warga lansia tetap mendapat hak layanannya di hari yang sama tanpa menabrak aturan sistem digital. Pilihan C terdengar solutif, tetapi membuat pedagang itu bolak-balik dan bergantung pada keluarga di rumah.',
    tip: 'Layanan digital tidak boleh menyulitkan lansia atau warga yang kurang akrab dengan gawai. Dampingi langsung lewat pojok bantuan kantor.'
  },
  {
    id: 245,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Dinas pajak daerah baru menerapkan tahap verifikasi tambahan untuk mencegah pemalsuan dokumen. Di ruang tunggu, beberapa wajib pajak mengomel keras karena prosesnya terasa makin berbelit. Jika Anda petugas loketnya, bagaimana Anda merespons?',
    options: {
      A: 'Ikut mengeluhkan kebijakan baru itu di depan warga supaya mereka merasa petugas juga memahami kekesalan mereka.',
      B: 'Menyampaikan bahwa aturan ini turun langsung dari pusat sehingga percuma memprotes petugas loket yang hanya menjalankan tugas.',
      C: 'Jelaskan tujuan verifikasi demi keamanan data mereka, pandu alurnya biar lancar, dan catat masukannya untuk pimpinan.',
      D: 'Tetap diam mengabaikan keluhan di ruang tunggu selama pemeriksaan berkas di meja Anda berjalan sesuai standar.',
      E: 'Melewati sebagian tahap verifikasi khusus bagi wajib pajak yang terlihat sudah emosi agar antrean cepat mereda.'
    },
    answer: 'C',
    scores: { A: 2, B: 3, C: 5, D: 4, E: 1 },
    explanation:
      'Langkah C menenangkan warga lewat penjelasan yang jelas, tetap membantu alur berkas, dan membawa keluhan itu ke jalur evaluasi pimpinan. Pilihan D patuh prosedur, tetapi membiarkan kegelisahan warga tanpa komunikasi.',
    tip: 'Saat aturan baru diprotes di ruang tunggu, jelaskan manfaatnya untuk warga, bantu prosesnya, lalu teruskan kritik itu sebagai masukan evaluasi.'
  },
  {
    id: 246,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang ibu hamil tua datang mengurus dokumen kependudukan dan mulai terlihat pucat karena lama berdiri. Kursi prioritas di dekat loket ternyata penuh diduduki pengunjung muda yang sibuk bermain ponsel. Tindakan mana yang paling tepat?',
    options: {
      A: 'Membiarkannya saja karena prinsip antrean yang datang lebih dulu bebas memilih kursi mana pun yang masih kosong.',
      B: 'Menegur pengunjung muda itu dengan suara keras di depan ruang tunggu supaya langsung malu dan segera berdiri.',
      C: 'Meminta ibu hamil tersebut bersabar sebentar lagi karena nomor antreannya tinggal beberapa giliran lagi menuju loket.',
      D: 'Mengambilkan segelas air minum untuk ibu hamil tersebut agar ia lebih segar sambil tetap menunggu giliran berdiri.',
      E: 'Minta pengunjung muda itu pindah dengan sopan, persilakan ibu hamil duduk, lalu bantu proses di jalur prioritas.'
    },
    answer: 'E',
    scores: { A: 1, B: 3, C: 2, D: 4, E: 5 },
    explanation:
      'Pilihan E langsung menyelesaikan masalah inti: kursi prioritas kembali ke yang berhak dan ibu hamil segera tertangani tanpa keributan. Pilihan D menunjukkan perhatian, tetapi membiarkan beliau tetap berdiri tanpa jalur prioritas.',
    tip: 'Untuk kelompok rentan seperti ibu hamil, lansia, dan penyandang disabilitas, aktifkan hak kursi dan jalur prioritas dengan teguran sopan.'
  },
  {
    id: 247,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Sertifikat tanah seorang pemohon baru saja rampung diterbitkan. Sebagai tanda terima kasih karena merasa dilayani ramah, ia menyodorkan bingkisan makanan mahal dan kupon belanja, sambil menekankan itu murni ucapan syukur, sebab urusannya sudah selesai. Sikap Anda?',
    options: {
      A: 'Tolak halus di tempat, jelaskan bahwa melayani dengan baik memang tugas ASN dan kantor melarang segala bentuk gratifikasi.',
      B: 'Menerima bingkisan makanannya saja untuk dimakan bareng teman seloket supaya pemohon tidak merasa ditolak mentah-mentah.',
      C: 'Menerima kedua pemberian tersebut dulu agar tidak canggung, lalu melaporkannya ke Unit Pengendalian Gratifikasi (UPG) pekan depan.',
      D: 'Mengembalikan kupon belanjanya tetapi mengambil makanannya karena nilainya dianggap wajar sebagai buah tangan biasa.',
      E: 'Memintanya menitipkan bingkisan tersebut di pos satpam depan saja agar tidak terlihat langsung di area meja pelayanan.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 4, D: 3, E: 1 },
    explanation:
      'Pilihan A menutup celah gratifikasi sejak awal dengan cara santun dan jelas. Pilihan C memang mengikuti jalur lapor UPG, tetapi jika pemberian disodorkan langsung di hadapan Anda, menolak di tempat jauh lebih bersih daripada menerima dulu.',
    tip: 'Gratifikasi yang diberikan langsung di depan mata harus ditolak halus di tempat. Lapor UPG berlaku bila pemberian tidak bisa ditolak langsung, misalnya dikirim lewat kurir.'
  },
  {
    id: 248,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang warga tuli datang ke loket informasi menanyakan syarat kartu pencari kerja, sementara tidak ada satu pun petugas di sana yang bisa bahasa isyarat. Apa yang paling baik Anda lakukan?',
    options: {
      A: 'Memintanya pulang dulu dan kembali lain hari bersama keluarga atau pendamping yang bisa berkomunikasi lisan.',
      B: 'Berbicara dengan suara jauh lebih keras dan cepat sambil menunjuk papan informasi supaya ia bisa membaca gerak bibir.',
      C: 'Sambut ramah, komunikasikan syaratnya lewat tulisan atau aplikasi teks di ponsel sampai ia paham, lalu usulkan pelatihan bahasa isyarat.',
      D: 'Menyerahkan lembar persyaratan tercetak sambil tersenyum ramah tanpa mengecek apakah masih ada syarat yang membuatnya bingung.',
      E: 'Meminta petugas loket lain mengambil alih giliran itu karena Anda merasa canggung dan takut salah memberi penjelasan.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 4, E: 3 },
    explanation:
      'Opsi C langsung menjawab kebutuhan warga dengan media komunikasi yang mudah dipahami, sekaligus mendorong perbaikan layanan lewat usulan pelatihan. Opsi D sopan, tetapi belum memastikan warga benar-benar mengerti isi syaratnya.',
    tip: 'Saat melayani penyandang disabilitas dan ada kendala komunikasi, segera ganti ke media yang efektif seperti tulisan atau teks di ponsel, lalu pastikan informasinya jelas.'
  },
  {
    id: 249,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Listrik di kantor kecamatan mendadak padam dan genset butuh sekitar 30 menit untuk hidup. Ruang tunggu mulai penuh dan beberapa warga mengeluh karena sudah izin cuti kerja. Langkah mana yang paling pas?',
    options: {
      A: 'Menutup tirai loket sementara lalu beristirahat di ruang belakang sampai komputer dan listrik menyala normal kembali.',
      B: 'Sampaikan perkiraan waktu genset menyala ke warga, sambil tetap memeriksa kelengkapan berkas fisik supaya nanti tinggal input.',
      C: 'Meminta seluruh warga pulang dulu dan kembali besok pagi agar antrean tidak menumpuk terlalu lama di ruang tunggu.',
      D: 'Tetap duduk siaga di meja loket dengan diam sambil sesekali mengecek tombol komputer menunggu aliran listrik kembali.',
      E: 'Menjelaskan ke warga bahwa pemadaman berasal dari jaringan PLN sehingga petugas kantor tidak bisa disalahkan atas keterlambatan.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 2, D: 4, E: 3 },
    explanation:
      'Pilihan B memberi kepastian waktu tunggu dan memanfaatkan jeda 30 menit untuk memeriksa berkas fisik lebih dulu. Pilihan D menunjukkan kesigapan berada di meja, tetapi tidak memberi informasi maupun mencicil proses yang bisa dilakukan manual.',
    tip: 'Bila listrik atau sistem mati sebentar, kabari warga berapa lama perkiraannya dan cicil tahap manual seperti cek berkas fisik.'
  },
  {
    id: 250,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Anda memergoki oknum petugas keamanan di parkiran kantor kerap menawarkan "jalur cepat" berbayar kepada warga yang hendak mengurus izin usaha. Bagaimana tindakan Anda?',
    options: {
      A: 'Membiarkannya saja karena area parkir bukan bagian dari tugas meja loket Anda dan tidak ingin mencari masalah internal.',
      B: 'Tetap memproses berkas titipan yang ia bawa selama warga yang bersangkutan memang rela membayar uang tambahan tersebut.',
      C: 'Menegurnya langsung dengan suara keras di depan ruang pelayanan agar warga tahu praktik percaloan itu dilarang kantor.',
      D: 'Proses antrean loket ketat sesuai urutan, beri tahu warga layanan bebas calo, lalu laporkan oknum itu ke pengawas internal.',
      E: 'Menasihati oknum petugas keamanan itu secara singkat agar tidak menawarkan jasa serupa ketika antrean sedang ramai.'
    },
    answer: 'D',
    scores: { A: 2, B: 1, C: 4, D: 5, E: 3 },
    explanation:
      'Pilihan D menutup celah calo di loket, mengedukasi warga, dan meneruskan temuan pungli ke jalur pengawasan resmi. Pilihan C berani menentang, tetapi menegur keras di ruang tunggu bisa membuat gaduh tanpa memastikan penindakan dari atasan.',
    tip: 'Menghadapi calo atau indikasi pungli di lingkungan kantor, jaga antrean tetap ketat, ingatkan warga bahwa layanan resmi tanpa calo, dan laporkan ke pengawas internal.'
  },
  {
    id: 251,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang warga dari luar kota keliru membawa fotokopi dokumen tanpa legalisasi, padahal syarat resmi mewajibkan dokumen asli atau salinan berlegalisasi. Ia memohon tetap diloloskan karena rumahnya jauh sekali. Apa sikap Anda?',
    options: {
      A: 'Meloloskan berkasnya sekali ini saja atas dasar rasa kasihan karena ia sudah menempuh perjalanan jauh dari luar kota.',
      B: 'Menolak berkasnya secara tegas sesuai peraturan dan memintanya kembali ke kota asal untuk melengkapi legalisasi tanpa penjelasan lain.',
      C: 'Jelaskan bahwa syarat legalisasi tetap wajib, lalu cek apakah kantor punya opsi verifikasi digital atau kirim berkas susulan.',
      D: 'Memintanya menitipkan biaya administrasi tambahan sebagai jaminan sambil berkasnya diproses lebih dulu di sistem.',
      E: 'Menyarankannya mencoba peruntungan di loket petugas lain yang biasanya lebih longgar saat memeriksa dokumen warga.'
    },
    answer: 'C',
    scores: { A: 2, B: 4, C: 5, D: 1, E: 3 },
    explanation:
      'Pilihan C menjaga kepatuhan aturan sekaligus mencari jalan keluar resmi yang meringankan warga agar tidak perlu bolak-balik. Pilihan B memang patuh syarat, tetapi terlalu kaku dan tidak menawarkan alternatif prosedur yang tersedia.',
    tip: 'Jangan melanggar syarat SOP karena kasihan, tetapi selalu cek apakah ada alternatif resmi seperti verifikasi digital atau berkas susulan.'
  },
  {
    id: 252,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Masuk aduan di kanal resmi kantor soal petugas lapangan unit Anda yang telat dua jam dari jadwal pengukuran lahan tanpa kabar. Sebagai penanggung jawab layanan pengaduan, langkah mana yang paling tepat?',
    options: {
      A: 'Menghapus aduan itu dari sistem begitu petugas berhasil dihubungi supaya catatan evaluasi kinerja unit tetap terlihat bersih.',
      B: 'Membela petugas lapangan di balasan aduan dengan alasan kemacetan jalan memang sulit diprediksi dan wajar terjadi.',
      C: 'Menyimpan aduan tersebut di arsip untuk dibahas sekaligus saat rapat evaluasi akhir tahun bersama seluruh tim.',
      D: 'Mengirimkan balasan otomatis standar bahwa laporan sudah diterima sistem tanpa menindaklanjuti kepastian jadwal petugas.',
      E: 'Minta maaf ke pelapor, konfirmasi kendala petugas di lapangan, pastikan pengukuran tuntas, lalu evaluasi ketepatan waktu tim.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
    explanation:
      'Opsi E menangani aduan sampai beres: mengakui kesalahan, memastikan layanan pengukuran benar-benar selesai, dan membenahi disiplin tim. Opsi D hanya berhenti pada balasan formalitas tanpa menyelesaikan persoalan warga.',
    tip: 'Aduan publik yang masuk butuh empat langkah nyata: minta maaf, cek fakta ke petugas, pastikan urusan warga tuntas, lalu perbaiki internal.'
  },
  {
    id: 253,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Hujan turun deras sekali saat seorang warga datang basah kuyup untuk mengurus surat pindah domisili. Formulir yang ia bawa dari rumah ikut basah dan tintanya luntur. Bagaimana tindakan Anda?',
    options: {
      A: 'Memintanya membeli dan mencetak formulir baru di tempat fotokopi seberang jalan meskipun hujan masih turun cukup deras.',
      B: 'Menyarankannya pulang lebih dulu untuk berganti baju kering dan kembali lagi ke kantor saat cuaca sudah cerah.',
      C: 'Menegurnya di depan meja loket karena dinilai kurang hati-hati melindungi dokumen penting ketika bepergian saat hujan.',
      D: 'Tawarkan tisu, berikan formulir pengganti dari kantor, lalu bantu mengisi ulang agar suratnya bisa selesai hari itu juga.',
      E: 'Tetap memproses formulir yang basah dan tulisannya kabur itu apa adanya supaya urusan warga cepat selesai.'
    },
    answer: 'D',
    scores: { A: 3, B: 4, C: 1, D: 5, E: 2 },
    explanation:
      'Pilihan D memberi perhatian sederhana yang langsung membantu warga sekaligus menjaga kerapian arsip dengan formulir baru. Pilihan B berniat menjaga kenyamanan warga, tetapi membuat keperluannya tertunda.',
    tip: 'Pelayanan yang baik sering terlihat dari hal sederhana: bantu kesulitan kecil warga di tempat tanpa mengorbankan standar kelengkapan berkas.'
  },
  {
    id: 254,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Ruang tunggu dan loket di unit Anda terbatas, sehingga tiap hari Senin antrean warga selalu meluber sampai ke teras kantor. Sebagai staf pelayanan, usulan mana yang paling masuk akal?',
    options: {
      A: 'Petakan jam paling padat hari Senin, lalu usulkan ke atasan sistem antrean per sesi dan petugas pengarah di pintu masuk.',
      B: 'Memangkas kuota antrean harian secara ketat agar ruang tunggu di dalam kantor selalu terlihat lengang dan rapi.',
      C: 'Tetap melayani seperti rutinitas biasa karena soal sempitnya gedung dan jumlah kursi adalah urusan bagian sarana prasarana.',
      D: 'Mengimbau warga agar menghindari hari Senin dan memindahkan seluruh pengurusan berkas mereka ke hari Jumat.',
      E: 'Mempercepat alur loket di hari Senin dengan memangkas ketelitian pemeriksaan dokumen agar antrean lekas habis.'
    },
    answer: 'A',
    scores: { A: 5, B: 3, C: 4, D: 2, E: 1 },
    explanation:
      'Pilihan A menyelesaikan penumpukan dari pengaturan alur berdasarkan pola jam sibuk tanpa memotong hak layanan warga. Pilihan C tetap bekerja rutin, tetapi pasif melihat masalah yang berulang setiap pekan.',
    tip: 'Bila ruangan terbatas dan antrean membeludak, benahi manajemen alurnya (misalnya jadwal per sesi dan petugas pengarah), jangan pangkas kuota atau ketelitian.'
  },
  {
    id: 255,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Seorang warga negara asing (WNA) yang bekerja resmi di kota Anda datang mengurus surat domisili. Ia kesulitan berbahasa Indonesia dan petugas loket depan tampak panik lalu menghindar. Kebetulan bahasa Inggris Anda cukup lancar. Apa yang Anda lakukan?',
    options: {
      A: 'Menunggu diminta atasan atau petugas loket depan dulu supaya tidak dianggap ikut campur di luar meja tugas Anda.',
      B: 'Tawarkan bantuan ke petugas loket depan untuk memandu komunikasi dengan WNA itu sampai urusan domisilinya selesai.',
      C: 'Menyarankan WNA tersebut pulang dulu dan datang kembali lain hari dengan membawa penerjemah tersumpah sendiri.',
      D: 'Menuliskan daftar persyaratan dalam bahasa Indonesia di selembar kertas lalu meminta WNA itu menerjemahkannya sendiri.',
      E: 'Membiarkan petugas loket depan mengatasinya sendiri supaya ia terbiasa menghadapi pemohon dari berbagai latar belakang.'
    },
    answer: 'B',
    scores: { A: 3, B: 5, C: 2, D: 4, E: 1 },
    explanation:
      'Di situasi ini, B paling tepat karena Anda langsung memanfaatkan kemampuan bahasa untuk melancarkan layanan sekaligus meringankan rekan kerja. Pilihan D mencoba membantu, tetapi tidak efisien padahal Anda bisa berkomunikasi langsung.',
    tip: 'Kalau Anda punya keahlian yang pas untuk membantu rekan saat melayani warga, langsung tawarkan bantuan dengan sopan.'
  },
  {
    id: 256,
    section: 'TKP',
    subtopic: 'Pelayanan Publik',
    question:
      'Menjelang libur panjang hari raya, pemohon dokumen perjalanan di kantor Anda melonjak dua kali lipat. Kenalan lama dari almamater menelepon dan meminta tolong menitipkan berkas keluarganya lewat Anda tanpa ikut antrean resmi. Bagaimana sikap Anda?',
    options: {
      A: 'Tolak halus titipannya, jelaskan sistem antrean berlaku sama untuk semua, lalu infokan jadwal kuota resmi yang masih kosong.',
      B: 'Menerima titipan berkasnya diam-diam lalu memasukkannya saat lembur sore agar tidak ketahuan pemohon lain di ruang tunggu.',
      C: 'Menolak dengan nada dingin dan langsung memblokir nomornya karena dianggap mengajak Anda melanggar aturan kantor.',
      D: 'Menyuruhnya menghubungi kepala bidang secara langsung karena Anda tidak mau menanggung risiko bila suatu saat diperiksa.',
      E: 'Membantu memproses satu berkas anggota keluarganya saja agar terlihat adil bagi teman sekaligus tidak terlalu mencolok.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 4, D: 3, E: 2 },
    explanation:
      'Pilihan A menjaga kesetaraan layanan dengan cara tegas namun sopan, sekaligus tetap memberi informasi kuota resmi yang membantu. Pilihan C berintegritas menolak, tetapi bereaksi emosional sampai memutus hubungan.',
    tip: 'Diminta jalur khusus oleh kenalan atau keluarga, tolak dengan sopan lalu arahkan ke jadwal resmi yang tersedia. Jangan menolak kasar atau langsung memblokir.'
  },

  // === JEJARING KERJA (257 - 270) ===
  {
    id: 257,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda masuk dalam panitia hari jadi instansi yang terdiri dari beberapa subbagian. Makin dekat hari acara, koordinasi justru kendur dan beberapa anggota cuma menunggu perintah tanpa gerak. Apa yang Anda lakukan?',
    options: {
      A: 'Fokus menyelesaikan tugas seksi Anda sendiri saja supaya nama Anda tetap aman kalau nanti persiapan acara berantakan.',
      B: 'Mengadu ke atasan bahwa panitia sekarang tidak kompak lalu mengusulkan seluruh susunan tim dirombak ulang.',
      C: 'Ajak tim rapat singkat untuk mencocokkan progres, memetakan kendala, dan membagi ulang peran yang masih kosong.',
      D: 'Mengambil alih semua tugas anggota lain diam-diam sampai lembur sendiri agar acara tetap terlaksana sesuai jadwal.',
      E: 'Menunggu ketua panitia menyadari situasi tim yang mulai pasif dan memanggil semua anggota buat rapat evaluasi.'
    },
    answer: 'C',
    scores: { A: 3, B: 2, C: 5, D: 1, E: 4 },
    explanation:
      'Opsi C mencairkan kebuntuan lewat inisiatif koordinasi langsung tanpa melangkahi ketua panitia. Opsi E menghormati struktur panitia, tetapi terlalu pasif ketika hari acara sudah di depan mata.',
    tip: 'Kalau koordinasi tim mulai kendur, jangan menunggu atau mengambil alih semuanya sendiri. Buka obrolan singkat untuk menyamakan progres dan kendala.'
  },
  {
    id: 258,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Seorang rekan satu tim sering melempar bagian kerja yang sulit ke anggota lain dengan alasan sibuk. Padahal Anda beberapa kali melihat ia santai mengobrol lama di jam kerja. Bagaimana sikap Anda?',
    options: {
      A: 'Membalas perlakuannya dengan ikut melempar sebagian tugas rutin Anda kepadanya supaya ia merasakan sendiri repotnya.',
      B: 'Ajak ia bicara empat mata soal pembagian tugas yang adil; kalau tidak berubah, bahas beban kerja bareng ketua tim.',
      C: 'Langsung melaporkannya ke kepala bagian disertai catatan jam kerjanya tanpa pernah menegur atau mengajaknya bicara dulu.',
      D: 'Menerima semua lemparan tugasnya dengan diam dan tetap mengerjakannya agar suasana ruangan tidak berubah canggung.',
      E: 'Menyindir kebiasaannya lewat pesan di grup obrolan tim supaya rekan kerja lain ikut merasa dan ramai-ramai menegurnya.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 4, D: 3, E: 2 },
    explanation:
      'Pilihan B menempuh tahapan komunikasi kerja yang dewasa: tegur langsung secara pribadi lebih dulu, baru bawa ke ketua tim bila tetap terulang. Pilihan C melewatkan kesempatan klarifikasi antarrekan.',
    tip: 'Menghadapi rekan yang suka melempar pekerjaan, ajak bicara empat mata dulu. Jika tidak ada perubahan, baru bahas pembagian beban kerja bersama ketua tim.'
  },
  {
    id: 259,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Divisi perencanaan dan divisi keuangan berselisih soal mekanisme penyaluran dana bantuan pemberdayaan desa. Gara-gara tarik ulur itu, draf petunjuk teknis tertahan hampir sepekan. Sebagai wakil salah satu divisi, langkah mana yang paling tepat?',
    options: {
      A: 'Bersikukuh mempertahankan usulan divisi Anda sampai akhir karena merasa tim Anda paling paham kebutuhan warga desa.',
      B: 'Menyerahkan seluruh keputusan ke divisi keuangan saja agar perdebatan segera selesai dan draf cepat naik ke pimpinan.',
      C: 'Menghentikan pembahasan dulu sambil menunggu pimpinan puncak turun tangan mengeluarkan keputusan sepihak untuk kedua divisi.',
      D: 'Usulkan rapat bersama kedua divisi untuk menyandingkan dasar aturan dengan kebutuhan lapangan demi mencari jalan tengah.',
      E: 'Mengkritik sikap kaku divisi keuangan di rapat internal divisi Anda sendiri agar seluruh tim sepakat menolak revisi mereka.'
    },
    answer: 'D',
    scores: { A: 2, B: 3, C: 4, D: 5, E: 1 },
    explanation:
      'Pilihan D mempertemukan kedua sudut pandang di satu meja berdasarkan aturan dan kondisi lapangan. Pilihan C hanya menunggu instruksi pimpinan tanpa usaha mempertemukan perbedaan teknis antarunit.',
    tip: 'Saat dua divisi berbeda pandangan, duduk bersama menyandingkan aturan dan data lapangan jauh lebih cepat menghasilkan solusi daripada saling bertahan.'
  },
  {
    id: 260,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda baru dipindahkan ke tim proyek yang anggotanya sudah lama bekerja bareng. Ritme mereka sangat cepat dan banyak istilah internal yang belum Anda kenali. Apa cara terbaik agar cepat menyesuaikan diri?',
    options: {
      A: 'Diam saja sepanjang rapat dan ikut mengangguk seolah paham supaya tidak dianggap lamban oleh rekan-rekan lama.',
      B: 'Meminta anggota tim lain memperlambat tempo kerja mereka selama beberapa bulan sampai Anda benar-benar hafal alurnya.',
      C: 'Mengambil pekerjaan administrasi ringan saja dulu sambil menunggu lama-kelamaan terbiasa dengan pola kerja mereka.',
      D: 'Menghadap atasan untuk meminta dipindahkan kembali ke tim lama yang alur kerjanya sudah lebih nyaman Anda kuasai.',
      E: 'Pelajari dokumen proyek sebelumnya, tanya istilah yang belum jelas, dan minta masukan rekan agar cepat seirama.'
    },
    answer: 'E',
    scores: { A: 2, B: 3, C: 4, D: 1, E: 5 },
    explanation:
      'Opsi E menggabungkan belajar mandiri dari dokumen lama dengan keterbukaan bertanya pada tim. Opsi C masih mau membantu pekerjaan ringan, tetapi membuat Anda lambat masuk ke tugas utama proyek.',
    tip: 'Baru masuk tim dengan ritme cepat? Baca arsip proyek lama, jangan malu bertanya istilah yang asing, dan serap masukan rekan.'
  },
  {
    id: 261,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Instansi Anda bekerja sama dengan dinas kesehatan, dinas pendidikan, dan relawan lokal untuk program pencegahan stunting. Menjelang pelaksanaan, informasi sering simpang siur karena banyak pihak terlibat. Solusi koordinasi mana yang paling efektif?',
    options: {
      A: 'Mengusulkan setiap instansi menjalankan program masing-masing di kecamatan berbeda supaya tidak perlu terlalu sering rapat bareng.',
      B: 'Mengurangi keterlibatan relawan lokal dari rapat persiapan supaya jumlah peserta lebih sedikit dan keputusan cepat diambil.',
      C: 'Mengandalkan koordinasi lisan ketika bertemu langsung di lapangan saja agar alurnya lebih santai dan tidak ribet dokumen.',
      D: 'Buat satu kanal komunikasi bersama, tunjuk satu narahubung (PIC) per pihak, lalu susun pembagian tugas dan jadwal evaluasi.',
      E: 'Menunggu dinas kesehatan mengambil kendali penuh atas semua alur komunikasi karena stunting memang fokus utamanya kesehatan.'
    },
    answer: 'D',
    scores: { A: 2, B: 1, C: 3, D: 5, E: 4 },
    explanation:
      'Pilihan D merapikan alur lintas instansi dan relawan lewat satu pintu komunikasi, PIC yang jelas, dan jadwal evaluasi. Pilihan E menghormati peran dinas kesehatan, tetapi kurang aktif ikut menata koordinasi.',
    tip: 'Kerja sama banyak instansi dan komunitas butuh satu kanal informasi, PIC dari tiap unsur, serta pembagian peran tertulis.'
  },
  {
    id: 262,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Di tengah presentasi hasil kerja tim di depan pimpinan, seorang rekan lupa membawa data pendukung penting sehingga suasana mendadak canggung. Kebetulan Anda menyimpan salinan data itu di laptop. Apa tindakan Anda?',
    options: {
      A: 'Menyampaikan di depan pimpinan bahwa rekan tersebut kurang teliti menyiapkan bahan lalu mengambil alih seluruh presentasi.',
      B: 'Tampilkan data cadangan dari laptop Anda untuk melengkapi paparannya sebagai satu tim tanpa menyudutkan rekan itu.',
      C: 'Membiarkannya mencari cara sendiri menjawab pertanyaan pimpinan supaya menjadi pelajaran agar lain kali lebih siap.',
      D: 'Menunggu sampai rapat selesai lalu baru memberi tahu rekan Anda di luar ruangan bahwa Anda sebenarnya membawa datanya.',
      E: 'Mengusulkan ke pimpinan agar presentasi tim dihentikan dulu dan dijadwalkan ulang minggu depan supaya bahan lebih lengkap.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 3, E: 4 },
    explanation:
      'Jawaban paling tepat adalah B: hasil rapat tetap terjaga dan rekan tidak dipermalukan di hadapan pimpinan. Pilihan E memang melindungi rekan, tetapi menunda rapat padahal datanya sudah ada di depan Anda.',
    tip: 'Dalam presentasi tim, saling bantu saat ada rekan yang terlewat adalah hal biasa. Lengkapi datanya dengan tenang tanpa menjatuhkan siapa pun.'
  },
  {
    id: 263,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Rekan satu ruangan Anda senang mengobrol dan berdiskusi santai sambil bekerja, sedangkan Anda butuh suasana tenang untuk menyusun telaah kebijakan. Lama-kelamaan fokus Anda terganggu. Langkah mana yang paling bijak?',
    options: {
      A: 'Langsung menghadap kepala subbagian minta pindah meja ke ruangan lain tanpa pernah membicarakan keluhan itu dengan rekan Anda.',
      B: 'Memasang raut muka kesal dan menjawab singkat setiap kali ia mengajak ngobrol dengan harapan ia lama-lama sadar sendiri.',
      C: 'Ikut meladeni obrolannya panjang lebar demi menjaga keakraban ruangan meskipun pekerjaan telaah Anda akhirnya molor.',
      D: 'Memakai penyumbat telinga sepanjang hari kerja dan pura-pura tidak mendengar setiap kali rekan tersebut menyapa.',
      E: 'Sampaikan baik-baik bahwa Anda senang berdiskusi dengannya, lalu sepakati jam fokus tenang supaya target masing-masing aman.'
    },
    answer: 'E',
    scores: { A: 3, B: 2, C: 1, D: 4, E: 5 },
    explanation:
      'Opsi E menjaga hubungan kerja tetap hangat sekaligus melindungi waktu fokus Anda lewat kesepakatan bersama. Opsi D meredam gangguan suara, tetapi membuat suasana ruangan jadi dingin dan kaku.',
    tip: 'Kalau gaya kerja rekan mengganggu fokus Anda, bicarakan baik-baik dan sepakati jam tenang bersama daripada memendam kesal.'
  },
  {
    id: 264,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dalam proyek pengembangan wisata daerah, instansi Anda menggandeng pelaku usaha lokal, akademisi, dan kelompok sadar wisata (pokdarwis). Belakangan, pelaku usaha mengeluh suara mereka kurang masuk di rancangan awal pemerintah. Apa langkah Anda?',
    options: {
      A: 'Tetap menjalankan rancangan awal pemerintah apa adanya karena dokumennya sudah lebih dulu disahkan di rapat internal.',
      B: 'Menyerahkan seluruh penyusunan ulang program kepada asosiasi pelaku usaha supaya mereka puas dan tidak protes lagi.',
      C: 'Gelarkan FGD setara untuk menyerap usulan pelaku usaha, lalu padukan dengan kajian akademisi dan kebutuhan pokdarwis.',
      D: 'Mencatat keluhan pelaku usaha secara informal di buku catatan sebagai arsip tanpa perlu mengubah rancangan yang sudah jadi.',
      E: 'Mengganti mitra pelaku usaha tersebut dengan paguyuban lain yang lebih cepat setuju dengan konsep awal dari pemerintah.'
    },
    answer: 'C',
    scores: { A: 3, B: 2, C: 5, D: 4, E: 1 },
    explanation:
      'Pilihan C membuka ruang dengar yang setara bagi pelaku usaha dan menggabungkannya dengan sudut pandang akademisi serta pokdarwis. Pilihan D hanya mencatat keluhan tanpa tindak lanjut nyata pada rancangan.',
    tip: 'Dalam kemitraan dengan pihak luar, dengarkan semua unsur secara setara lewat forum diskusi, lalu serap masukan yang masuk akal ke rencana kerja.'
  },
  {
    id: 265,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda melihat pegawai baru di unit sebelah tampak bingung mengurus administrasi lintas bagian karena belum hafal alur kantor, sementara rekan seunitnya sedang dinas luar. Sikap mana yang sebaiknya Anda ambil?',
    options: {
      A: 'Sapa ramah, jelaskan ringkas alur administrasi lintas unit, dan kenalkan ia ke kontak kunci agar mudah berkoordinasi.',
      B: 'Membiarkannya mencari tahu dan belajar dari kesalahan sendiri supaya nanti ia lebih cepat mandiri di lingkungan kantor.',
      C: 'Menyarankannya meminjam buku panduan kepegawaian tebal di perpustakaan kantor untuk dibaca sendiri pelan-pelan.',
      D: 'Mengambil alih dan mengerjakan seluruh administrasi miliknya selama bulan pertama supaya ia tidak kerepotan.',
      E: 'Tetap menunggu di meja kerja sampai ia datang menghampiri sendiri dan meminta bantuan kepada Anda.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 3, D: 2, E: 4 },
    explanation:
      'Pilihan A membantu pegawai baru memahami peta koordinasi kantor sehingga ia bisa mandiri lebih cepat. Pilihan E memang mau membantu bila diminta, tetapi kurang peka melihat rekan yang jelas sedang kesulitan.',
    tip: 'Melihat pegawai baru bingung soal alur kantor, langsung sapa dan bantu kenalkan ke kontak kerja terkait tanpa menunggu diminta.'
  },
  {
    id: 266,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Rekan dari divisi lain meminta data operasional untuk laporan mendadak pimpinannya. Data itu memang saling berkaitan, tetapi biasanya perlu surat permintaan resmi antarunit. Apa yang paling tepat Anda lakukan?',
    options: {
      A: 'Langsung menolak mentah-mentah di tempat karena ia datang tanpa membawa surat permintaan resmi yang sudah ditandatangani.',
      B: 'Cek klasifikasi keamanan datanya, minta izin atasan agar bisa segera dibagikan, sambil menyusulkan catatan administrasi resminya.',
      C: 'Langsung mengirimkan seluruh berkas data mentah lewat pesan pribadi supaya urusannya cepat beres tanpa perlu melapor atasan.',
      D: 'Memintanya menunggu seminggu penuh sampai alur surat-menyurat antarunit selesai tanpa menawarkan cara percepatan apa pun.',
      E: 'Menyarankannya memakai angka perkiraan dari laporan tahun lalu dulu supaya tidak repot mengurus izin data terbaru.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 4, E: 3 },
    explanation:
      'Opsi B menjaga keamanan data dan tertib izin atasan, tetapi tetap membantu kebutuhan mendesak divisi lain lewat pencatatan susulan. Opsi D taat surat-menyurat, namun terlalu kaku untuk kondisi mendesak.',
    tip: 'Diminta data lintas divisi dalam keadaan mendesak? Cek dulu kerahasiaannya, koordinasikan izin ke atasan, dan tetap lengkapi administrasinya.'
  },
  {
    id: 267,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Proyek kerja sama dengan instansi mitra baru saja tuntas dengan hasil memuaskan. Beberapa anggota tim berpendapat hubungan komunikasi dengan mitra sudah selesai dan tidak perlu dijaga lagi. Bagaimana pandangan Anda?',
    options: {
      A: 'Sepakat dengan mereka, karena menjaga obrolan setelah proyek selesai hanya akan menambah pekerjaan di luar tugas rutin.',
      B: 'Tidak perlu sering berkabar, cukup hubungi mereka lagi kalau suatu saat kantor kita memang butuh bantuan mendadak.',
      C: 'Menjaga hubungan baik dengan pimpinan instansi mitra saja karena relasi di tingkat atas lebih berguna buat karier.',
      D: 'Cukup mengirim laporan akhir proyek lewat surat resmi lalu menutup semua grup dan kanal komunikasi bersama mereka.',
      E: 'Kirim ucapan terima kasih, bagikan evaluasi bersama, dan tetap jaga hubungan baik untuk kerja sama program berikutnya.'
    },
    answer: 'E',
    scores: { A: 1, B: 3, C: 2, D: 4, E: 5 },
    explanation:
      'Pilihan E merawat relasi kerja jangka panjang lewat apresiasi dan evaluasi bersama setelah proyek selesai. Pilihan D menyelesaikan kewajiban administrasi, tetapi memutus hubungan begitu saja.',
    tip: 'Relasi dengan mitra kerja jangan berhenti saat proyek selesai. Kirim ucapan terima kasih dan jaga komunikasi untuk kolaborasi ke depan.'
  },
  {
    id: 268,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dalam rapat tim, usulan rekan junior yang sebenarnya segar dan praktis sempat dipotong lalu diabaikan oleh anggota senior yang mendominasi diskusi. Sebagai sesama peserta rapat, apa sikap Anda?',
    options: {
      A: 'Minta waktu dengan sopan agar rekan junior bisa menuntaskan idenya, lalu ajak tim menimbang kelebihan setiap usulan.',
      B: 'Ikut mendukung pendapat anggota senior saja supaya jalannya rapat cepat selesai dan tidak memicu ketegangan.',
      C: 'Memotong balik pembicaraan anggota senior dengan nada tinggi untuk membela rekan junior di hadapan semua peserta.',
      D: 'Menghibur rekan junior di luar ruangan setelah rapat bubar sambil memuji idenya, tanpa ikut mengangkat usulan itu di rapat.',
      E: 'Memilih diam sepanjang diskusi karena mengatur giliran bicara sepenuhnya tanggung jawab pimpinan rapat.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 2, D: 4, E: 3 },
    explanation:
      'Pilihan A memberi kesempatan setara bagi gagasan bagus tanpa memancing konflik senioritas. Pilihan D menunjukkan empati setelah rapat, tetapi ide bernilai itu sudah telanjur hilang dari pembahasan.',
    tip: 'Di rapat tim, kualitas ide lebih penting daripada senioritas. Buka ruang bicara dengan sopan kalau ada rekan yang gagasannya terpotong.'
  },
  {
    id: 269,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Dua rekan satu subbagian sedang berselisih paham soal urusan pribadi di luar kantor. Masalah itu terbawa ke meja kerja hingga suasana dingin dan serah terima berkas di antara mereka jadi tersendat. Apa yang Anda lakukan?',
    options: {
      A: 'Mencari tahu detail masalah pribadi mereka satu per satu lalu terang-terangan membela pihak yang menurut Anda paling benar.',
      B: 'Menjaga jarak dari keduanya dan menghindari kerja bareng supaya Anda tidak ikut terseret ke dalam konflik mereka.',
      C: 'Dekati keduanya dengan netral, ingatkan soal kelancaran serah terima berkas, dan dorong mereka membereskan salah pahamnya.',
      D: 'Langsung melaporkan konflik pribadi keduanya ke bagian kepegawaian dan mengusulkan salah satu dari mereka segera dimutasi.',
      E: 'Mengambil alih semua peran perantara serah terima berkas di antara mereka diam-diam tanpa mengajak keduanya bicara.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 3, E: 4 },
    explanation:
      'Langkah C membantu meredakan kebuntuan secara netral agar urusan kantor tidak ikut terhambat. Pilihan E membuat berkas tetap jalan sementara, tetapi membiarkan kebuntuan komunikasi berlarut-larut.',
    tip: 'Saat konflik dua rekan mulai menghambat alur berkas, bersikaplah netral dan bantu jembatani komunikasi mereka demi kelancaran tugas.'
  },
  {
    id: 270,
    section: 'TKP',
    subtopic: 'Jejaring Kerja',
    question:
      'Anda ditugaskan menyusun program literasi keuangan desa bareng bank daerah dan karang taruna. Di tengah jalan, karang taruna mengeluh rapat selalu digelar di jam kerja sehingga anggota mereka yang kuliah atau bekerja tidak pernah bisa hadir. Bagaimana respons Anda?',
    options: {
      A: 'Tetap mempertahankan rapat di jam kerja karena aturan kantor mengharuskan semua kegiatan koordinasi dilakukan di jam dinas.',
      B: 'Mengganti unsur karang taruna dengan perangkat desa saja agar jadwal pertemuan jauh lebih gampang dicocokkan.',
      C: 'Meminta karang taruna tetap mengutus minimal satu orang siapa saja supaya daftar hadir perwakilan tetap terpenuhi.',
      D: 'Bahas bareng semua mitra untuk mencari jadwal fleksibel atau rapat hibrida agar karang taruna tetap bisa ikut aktif.',
      E: 'Mengirimkan ringkasan hasil keputusan rapat saja ke karang taruna setelah pihak kantor dan bank daerah mencapai sepakat.'
    },
    answer: 'D',
    scores: { A: 2, B: 1, C: 4, D: 5, E: 3 },
    explanation:
      'Opsi D menyesuaikan format dan jadwal bersama seluruh mitra agar suara karang taruna benar-benar hadir. Opsi C masih mengupayakan keterlibatan, tetapi cenderung formalitas tanpa memperhatikan kendala mitra.',
    tip: 'Bekerja sama dengan komunitas butuh keluwesan jadwal atau format rapat hibrida supaya seluruh pihak bisa ikut berpendapat.'
  },

  // === SOSIAL BUDAYA (271 - 284) ===
  {
    id: 271,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Sebagai CPNS baru, Anda mendapat SK penempatan di pulau terluar wilayah 3T yang listriknya terbatas dan sinyal internet sering hilang. Keluarga besar menyarankan Anda segera mengurus pindah begitu masa percobaan rampung. Bagaimana sikap Anda?',
    options: {
      A: 'Menjalani penempatan sementara sambil rajin melobi kenalan di pusat supaya secepat mungkin bisa mutasi pulang ke kota asal.',
      B: 'Bekerja secukupnya saja sesuai fasilitas yang ada karena kondisi daerah 3T tidak sebanding dengan tuntutan beban kerja.',
      C: 'Jalani tugas dengan tulus, berbaur dengan warga setempat, dan sesuaikan cara kerja dengan kondisi lapangan.',
      D: 'Menolak SK penempatan itu sekarang juga lalu mendaftar ulang CPNS tahun depan dengan memilih formasi di kota besar.',
      E: 'Menerima penempatan itu dengan berat hati dan sering mencari alasan izin pulang ke kota asal setiap ada kesempatan.'
    },
    answer: 'C',
    scores: { A: 2, B: 3, C: 5, D: 1, E: 4 },
    explanation:
      'Pilihan C menunjukkan kesediaan mengabdi di mana pun wilayah NKRI disertai adaptasi dengan warga lokal dan cara kerja yang realistis. Pilihan E masih mau berangkat, tetapi setengah hati dan sering meninggalkan pos tugas.',
    tip: 'Ditempatkan di daerah 3T? Terima amanahnya dengan lapang dada, kenali kebiasaan warga lokal, dan cari cara kerja yang pas dengan situasi lapangan.'
  },
  {
    id: 272,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Di kantor baru Anda, mayoritas pegawai berasal dari daerah setempat dan sering memakai bahasa daerah saat rapat santai. Akibatnya Anda dan dua pegawai pendatang lain kesulitan mengikuti alur obrolan. Tindakan mana yang paling pas?',
    options: {
      A: 'Belajar kosakata dasar bahasa daerah mereka, sambil mengingatkan ramah agar rapat kerja memakai bahasa Indonesia supaya semua paham.',
      B: 'Memprotes dengan suara keras di tengah ruangan bahwa memakai bahasa daerah di kantor melanggar aturan bahasa negara.',
      C: 'Memilih diam sepanjang rapat lalu hanya berdiskusi dengan sesama pegawai pendatang di luar ruangan setelah rapat bubar.',
      D: 'Melaporkan kebiasaan mereka ke pimpinan puncak agar segera diterbitkan surat larangan berbahasa daerah di lingkungan kantor.',
      E: 'Menebak-nebak sendiri inti pembicaraan mereka dari raut wajah tanpa pernah meminta penjelasan atau bertanya ulang.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 3, D: 4, E: 1 },
    explanation:
      'Jawaban terbaik ada di A: Anda menghargai bahasa setempat sambil tetap mengajak rekan memakai bahasa Indonesia untuk urusan kerja. Pilihan D terlalu cepat membawa masalah ke pimpinan puncak padahal bisa dibicarakan baik-baik dulu.',
    tip: 'Saat bahasa daerah mendominasi diskusi kerja, tunjukkan niat mengenal budaya lokal lalu ajak rekan dengan santun memakai bahasa Indonesia agar semua terlibat.'
  },
  {
    id: 273,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Saat bertugas di sebuah daerah pedalaman, warga mengundang Anda menghadiri syukuran panen adat lengkap dengan jamuan dan rangkaian tradisi lokal. Tradisi itu berbeda dari kebiasaan daerah Anda, tetapi tidak bertentangan dengan ajaran agama Anda. Apa yang Anda lakukan?',
    options: {
      A: 'Menolak undangan tersebut dengan alasan ASN harus menjaga jarak formal dan tidak boleh terlalu dekat dengan warga binaan.',
      B: 'Datang sebentar sekadar mengisi daftar hadir lalu buru-buru pamit pulang tanpa sempat menyapa tokoh adat setempat.',
      C: 'Hadir di lokasi acara, tetapi mengomentari tradisi mereka sebagai kebiasaan lama yang sudah saatnya ditinggalkan.',
      D: 'Hadir dengan hormat, ikuti rangkaian acara yang sesuai keyakinan Anda, dan gunakan kesempatan itu untuk akrab dengan warga.',
      E: 'Mengutus staf honorer saja mewakili Anda hadir di acara tersebut supaya Anda bisa beristirahat di rumah dinas.'
    },
    answer: 'D',
    scores: { A: 2, B: 4, C: 1, D: 5, E: 3 },
    explanation:
      'Opsi D menghormati adat warga sekaligus menjaga batasan keyakinan pribadi, sehingga hubungan petugas dengan masyarakat makin dekat. Opsi B masih memenuhi undangan, tetapi terasa kaku dan kurang menyapa warga.',
    tip: 'Diundang acara adat yang aman dan sejalan dengan keyakinan? Hadir dengan hormat untuk membangun kedekatan dan kepercayaan masyarakat.'
  },
  {
    id: 274,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Menjelang pembagian kelompok tugas lapangan, seorang rekan bergumam meremehkan pegawai lain lewat stereotip asal suku dengan menyebut orang dari suku tertentu biasanya kurang teliti. Bagaimana respons Anda?',
    options: {
      A: 'Ikut tertawa kecil saja supaya suasana menjelang keberangkatan tidak kaku dan menganggapnya sekadar candaan biasa.',
      B: 'Mengiyakan ucapannya sambil menambahkan contoh lain supaya pembicaraan cepat selesai dan tidak berdebat.',
      C: 'Menjauhi rekan tersebut mulai hari itu lalu membicarakan sikap intolerannya di belakang bersama pegawai ruangan lain.',
      D: 'Membiarkannya saja tanpa berkomentar karena penilaian hasil kerja lapangan nanti toh tetap dipegang langsung oleh atasan.',
      E: 'Luruskan dengan tenang bahwa ketelitian kerja bergantung pada orangnya, bukan asal sukunya, lalu ajak tim menilai adil.'
    },
    answer: 'E',
    scores: { A: 2, B: 1, C: 3, D: 4, E: 5 },
    explanation:
      'Pilihan E langsung meluruskan prasangka suku dengan bahasa santun dan adil tanpa memicu keributan. Pilihan D tidak ikut menyebarkan stereotip, tetapi mendiamkan sikap meremehkan di depan mata.',
    tip: 'Jangan menganggap stereotip suku atau agama di kantor sebagai bahan bercanda. Luruskan dengan tenang dan kembalikan penilaian pada kinerja individu.'
  },
  {
    id: 275,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Menjelang hari raya keagamaan yang dirayakan sebagian rekan kantor, meja layanan informasi tetap harus buka melayani warga yang tidak merayakan. Anda sendiri tidak merayakan hari besar tersebut. Sikap mana yang paling tepat?',
    options: {
      A: 'Menolak masuk piket karena tanggal merah sudah menjadi hak libur bersama semua pegawai tanpa memandang agama.',
      B: 'Ambil giliran piket atau tukar jadwal dengan ikhlas agar rekan yang merayakan bisa tenang beribadah dan berkumpul keluarga.',
      C: 'Bersedia menggantikan jadwal piket mereka dengan syarat rekan yang digantikan memberi uang ganti rugi pribadi kepada Anda.',
      D: 'Baru mau masuk piket kalau atasan sudah mengeluarkan surat perintah tugas tertulis yang mewajibkan Anda hadir.',
      E: 'Mengusulkan ke kepala kantor agar seluruh layanan publik ditutup total saja di tanggal merah supaya adil bagi semua pegawai.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 4, E: 3 },
    explanation:
      'Pilihan B menunjukkan kepedulian nyata antarumat beragama sekaligus menjaga layanan publik tetap jalan tanpa pamrih. Pilihan D tetap patuh bila diperintah, tetapi belum ada inisiatif membantu rekan.',
    tip: 'Salah satu bentuk toleransi paling nyata di kantor adalah sukarela mengambil jadwal piket saat rekan lain merayakan hari besar agamanya.'
  },
  {
    id: 276,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Anda menjadi koordinator bantuan bencana di kecamatan yang warganya beragam. Di posko beredar kabar burung bahwa pembagian logistik lebih mengutamakan kelompok tertentu hingga pengungsi mulai tegang. Langkah cepat apa yang Anda ambil?',
    options: {
      A: 'Menghentikan sementara semua penyaluran logistik dan menutup gudang sampai suasana di tenda pengungsi mereda sendiri.',
      B: 'Mengabaikan gosip di posko itu begitu saja karena Anda yakin catatan penyaluran selama ini sudah bersih dan jujur.',
      C: 'Meminta aparat keamanan memindahkan kelompok pengungsi yang paling vokal memprotes ke posko kecamatan sebelah.',
      D: 'Menjelaskan rincian pembagian kepada ketua posko saja di ruang belakang tanpa memberi keterangan terbuka ke pengungsi.',
      E: 'Buka data pembagian logistik bersama tokoh lintas elemen setempat, pastikan adil sesuai kebutuhan, dan tenangkan warga.'
    },
    answer: 'E',
    scores: { A: 2, B: 3, C: 1, D: 4, E: 5 },
    explanation:
      'Di situasi rawan gesekan seperti posko bencana, E paling ampuh: data dibuka terang, tokoh warga ikut dilibatkan, dan kecurigaan langsung mereda. Opsi D hanya melapor ke ketua posko sehingga pengungsi tetap diliputi isu.',
    tip: 'Kalau muncul isu pilih kasih di tengah masyarakat, buka datanya bersama tokoh setempat dan tunjukkan pembagian berdasar kebutuhan.'
  },
  {
    id: 277,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Warga perumahan dinas hendak menggelar malam keakraban dan pentas seni kemerdekaan. Beberapa keluarga pendatang ragu ikut karena khawatir budaya daerah asal mereka kurang cocok dengan kebiasaan mayoritas warga. Apa peran Anda?',
    options: {
      A: 'Membiarkan panitia cukup menampilkan kesenian mayoritas warga sekitar supaya persiapan panggung lebih ringkas dan hemat.',
      B: 'Menyarankan keluarga pendatang menyesuaikan diri dulu dengan adat mayoritas tanpa perlu diberi slot tampil di acara.',
      C: 'Mengusulkan acara pentas seni dibatalkan saja daripada nanti menimbulkan rasa canggung atau tidak nyaman antarwarga.',
      D: 'Usulkan tema panggung ragam Nusantara dan ajak keluarga pendatang ikut menampilkan seni atau kuliner daerah mereka.',
      E: 'Mengundang keluarga pendatang datang duduk di barisan depan sebagai penonton supaya mereka tetap merasa dilibatkan.'
    },
    answer: 'D',
    scores: { A: 2, B: 3, C: 1, D: 5, E: 4 },
    explanation:
      'Pilihan D memberi ruang tampil yang setara sehingga keluarga pendatang merasa diterima sebagai bagian dari lingkungan. Pilihan E ramah, tetapi baru menempatkan mereka sebagai penonton pasif.',
    tip: 'Menyatukan warga yang beragam paling terasa saat semua latar belakang diberi kesempatan ikut tampil, bukan cuma diajak menonton.'
  },
  {
    id: 278,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Dalam sosialisasi pengelolaan sampah di kelurahan, seorang tokoh warga senior bicara sangat blak-blakan dengan nada tinggi yang terkesan menolak gagasan Anda. Rekan satu tim Anda mulai tampak terpancing emosi. Apa sikap Anda?',
    options: {
      A: 'Membalas ucapannya dengan nada sama kerasnya agar wibawa instansi pemerintah tidak dipandang remeh di depan warga.',
      B: 'Tetap tenang menghargai gaya bicaranya, tenangkan rekan tim, lalu gali inti keberatannya untuk mencari cara yang cocok di warga.',
      C: 'Mempersingkat sesi tanya jawab dan segera menutup acara sosialisasi supaya tidak berkembang menjadi debat panas.',
      D: 'Meminta tokoh warga tersebut menahan komentar dan diam sampai seluruh slide paparan selesai baru boleh angkat bicara.',
      E: 'Mengalihkan pembicaraan ke program kelurahan lain dan melewati begitu saja keberatan yang tadi ia lontarkan.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 4, D: 2, E: 3 },
    explanation:
      'Opsi B menjaga kepala tetap dingin dan memahami bahwa gaya bicara blak-blakan sering kali merupakan kebiasaan setempat, lalu fokus mencari inti keberatannya. Opsi C menghindari keributan, tetapi membuat aspirasi penting warga terlewat.',
    tip: 'Berhadapan dengan warga yang bicara lugas atau bernada tinggi, jangan terpancing. Tenangkan tim lalu gali apa kekhawatiran sebenarnya.'
  },
  {
    id: 279,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Anda dijadwalkan dinas luar ke daerah yang masyarakatnya punya aturan berpakaian dan sopan santun bertamu jauh lebih konservatif dibanding kota asal Anda. Persiapan mana yang paling bijak?',
    options: {
      A: 'Pelajari sopan santun setempat sebelum berangkat, lalu sesuaikan pakaian dan tutur kata tanpa melepas kerapian ASN.',
      B: 'Tetap memakai gaya pakaian seperti di kota besar karena cara berbusana adalah hak pribadi selama masih rapi.',
      C: 'Baru menanyakan ke warga setelah sampai di lokasi apakah cara berpakaian Anda terasa mengganggu adat mereka.',
      D: 'Membatasi pertemuan tatap muka dengan warga setempat supaya Anda tidak sampai salah ucap atau salah bersikap.',
      E: 'Meminta panitia daerah memaklumi gaya berpakaian dan bicara pegawai dari kota besar sejak awal pertemuan.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 4, D: 3, E: 2 },
    explanation:
      'Pilihan A menyiapkan diri sebelum tiba di lokasi agar kehadiran Anda mudah diterima masyarakat setempat. Pilihan C memang punya niat menghormati adat, tetapi baru bertanya sesudah sampai sehingga kurang antisipatif.',
    tip: 'Adaptasi budaya paling mudah dimulai sebelum berangkat: cari tahu dulu tata krama dan kebiasaan berpakaian di daerah tujuan.'
  },
  {
    id: 280,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Di kantor Anda muncul kebiasaan pegawai selalu makan siang dan berkumpul hanya bersama rekan sedaerah. Lama-lama terbentuk kubu-kubu sendiri yang membuat koordinasi lintas unit ikut seret. Langkah apa yang sebaiknya Anda ambil?',
    options: {
      A: 'Ikut bergabung dengan kelompok sedaerah Anda saja supaya waktu istirahat tetap santai dan tidak terasa canggung.',
      B: 'Menegur kelompok-kelompok itu langsung di kantin setiap jam istirahat supaya mereka segera membubarkan diri.',
      C: 'Mulai berbaur lintas latar belakang dari diri sendiri, lalu gagas acara santai atau diskusi bareng antarunit agar sekat mencair.',
      D: 'Memilih makan siang sendiri di meja kerja saja supaya Anda tidak dicap memihak kelompok daerah mana pun.',
      E: 'Melaporkan kebiasaan makan siang berkelompok itu ke pimpinan kantor sebagai tanda awal perpecahan pegawai.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 3, E: 4 },
    explanation:
      'Langkah C mencairkan jarak sosial secara alami lewat contoh pribadi dan kegiatan bersama lintas unit. Pilihan E punya niat menjaga persatuan, tetapi langsung melapor ke atasan untuk urusan pergaulan bisa membuat suasana makin kaku.',
    tip: 'Untuk mencairkan kelompok kedaerahan di kantor, beri contoh dengan ikut berbaur dulu lalu hidupkan kegiatan bareng lintas unit.'
  },
  {
    id: 281,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Saat gotong royong merenovasi balai warga di lingkungan Anda, warga tua bersikeras mempertahankan bentuk bangunan tradisional, sementara anak muda ingin desain yang serba modern. Sebagai ASN yang tinggal di situ, bagaimana sikap Anda?',
    options: {
      A: 'Jembatani obrolan warga tua dan muda, lalu usulkan desain paduan berciri tradisional yang tetap praktis dipakai sekarang.',
      B: 'Mendukung penuh rencana warga muda karena bangunan serba modern jelas lebih awet, terang, dan murah perawatannya.',
      C: 'Mendukung penuh keinginan warga tua saja sebagai bentuk rasa hormat kepada sesepuh yang sudah lama tinggal di lingkungan itu.',
      D: 'Memilih bersikap netral dengan tidak datang ke rapat musyawarah warga agar tidak perlu memihak salah satu kubu.',
      E: 'Menyerahkan keputusan akhir sepenuhnya ke ketua RW saja tanpa ikut menyampaikan usulan jalan tengah.'
    },
    answer: 'A',
    scores: { A: 5, B: 3, C: 2, D: 1, E: 4 },
    explanation:
      'Pilihan A mempertemukan harapan kedua generasi lewat desain gabungan yang merawat identitas lokal sekaligus fungsional. Pilihan E menghormati wewenang ketua RW, tetapi tidak membantu menawarkan titik temu.',
    tip: 'Bila tradisi dan selera modern berbenturan di warga, cari titik temu yang mempertahankan ciri khas lokal namun tetap nyaman digunakan.'
  },
  {
    id: 282,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Seorang rekan yang baru berduka di kampung halaman menjalani tradisi masa berkabung tertentu, sehingga ia meminta izin tidak ikut acara hiburan ulang tahun kantor. Sebagai ketua panitia, apa keputusan Anda?',
    options: {
      A: 'Tetap mewajibkannya hadir penuh di seluruh sesi hiburan supaya kekompakan kantor terlihat utuh di depan pimpinan.',
      B: 'Mengizinkannya tidak hadir sambil sesekali menyindir alasannya di hadapan panitia lain supaya tidak ditiru pegawai lain.',
      C: 'Berikan izin dengan empati, sampaikan duka cita bareng tim, dan libatkan ia hanya di bagian acara yang membuatnya nyaman.',
      D: 'Langsung memberi izin absen dari acara hiburan tanpa perlu memberi ucapan perhatian atau kabar lanjutan dari tim.',
      E: 'Menyetujui izinnya dengan syarat ia membayar iuran acara sedikit lebih besar sebagai pengganti ketidakhadiran.'
    },
    answer: 'C',
    scores: { A: 2, B: 1, C: 5, D: 4, E: 3 },
    explanation:
      'Opsi C menghormati tradisi berkabung rekan sambil menunjukkan kehangatan dan empati tim. Opsi D sudah memberi izin, tetapi terkesan dingin dan kurang peduli pada kondisi rekan yang sedang berduka.',
    tip: 'Kepekaan sosial di kantor terlihat dari cara kita menghargai masa duka dan adat rekan: beri kelonggaran sekaligus tunjukkan perhatian tulus.'
  },
  {
    id: 283,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Anda bertugas memfasilitasi musyawarah penentuan lokasi fasilitas umum di desa yang terdiri dari dua dusun berbeda latar budaya. Keduanya sama-sama menuntut lokasi dibangun di dusun masing-masing. Cara mana yang paling tepat untuk menengahi?',
    options: {
      A: 'Memutuskan sepihak lokasi di dusun berpenduduk paling banyak karena secara hitungan suara jelas lebih banyak pemakainya.',
      B: 'Mengundi pilihan lokasi lewat koin di depan warga agar kalau nanti ada yang kecewa tidak bisa menyalahkan panitia.',
      C: 'Menunda pembangunan fasilitas itu sampai tahun anggaran depan hingga kedua dusun bisa sepakat sendiri tanpa bantuan.',
      D: 'Meminta kepala desa mengambil keputusan sendiri tanpa perlu mengundang perwakilan dusun agar rapat cepat selesai.',
      E: 'Ajak tokoh kedua dusun bermusyawarah terbuka sambil memetakan lokasi yang paling adil dan mudah dijangkau keduanya.'
    },
    answer: 'E',
    scores: { A: 2, B: 3, C: 1, D: 4, E: 5 },
    explanation:
      'Pilihan E mengedepankan musyawarah terbuka berbasis data jarak dan kemudahan akses sehingga keputusan lebih mudah diterima kedua dusun. Pilihan D menghormati kepala desa, tetapi menyingkirkan suara warga yang rawan memicu kecemburuan.',
    tip: 'Menengahi rebutan fasilitas antarwilayah harus lewat musyawarah terbuka dengan ukuran yang adil, seperti kemudahan akses bagi semua pihak.'
  },
  {
    id: 284,
    section: 'TKP',
    subtopic: 'Sosial Budaya',
    question:
      'Seorang rekan beda agama membawa makanan buatan rumah untuk dibagikan saat perayaan hari besarnya, tetapi Anda ragu soal kehalalan bahannya. Bagaimana cara merespons agar kerukunan tetap terjaga?',
    options: {
      A: 'Menerima makanannya di depan dia lalu langsung membuangnya diam-diam ke tempat sampah kantor begitu ia pergi.',
      B: 'Tanya bahannya dengan sopan; bila sesuai keyakinan Anda santap senang hati, kalau tidak tolak halus sambil ucapkan selamat.',
      C: 'Menolak keras di depan rekan lain sambil menegaskan bahwa makanan dari luar keyakinan Anda tidak terjamin keamanannya.',
      D: 'Menghindar dan menjauh dari meja rekan tersebut seharian penuh supaya Anda tidak sempat ditawari makanan.',
      E: 'Mengambil sedikit lalu memaksakan diri memakannya saja demi menjaga perasaan rekan meskipun hati Anda ragu.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 2, D: 4, E: 3 },
    explanation:
      'Pilihan B menjaga keteguhan keyakinan pribadi sekaligus menghargai niat baik rekan dengan cara jujur dan hangat. Pilihan D menghindari gesekan, tetapi malah menciptakan jarak dalam pergaulan kantor.',
    tip: 'Berpegang pada keyakinan pribadi tetap bisa dilakukan dengan hangat: tanya baik-baik, tolak halus kalau memang tidak cocok, dan tetap ucapkan selamat.'
  },

  // === TEKNOLOGI INFORMASI DAN KOMUNIKASI (285 - 298) ===
  {
    id: 285,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Kantor Anda baru beralih dari surat kertas ke aplikasi tata naskah dinas elektronik (TNDE) bertanda tangan digital. Di minggu pertama, banyak pegawai masih bingung hingga pengiriman surat melambat dan sebagian meminta kembali ke cara lama. Bagaimana sikap Anda?',
    options: {
      A: 'Ikut mendukung usulan kembali ke sistem kertas karena pada pekan pertama cara lama memang terbukti lebih cepat dipakai.',
      B: 'Memakai TNDE hanya untuk surat yang naik ke meja pimpinan, sedangkan surat antarstaf tetap memakai kertas biasa.',
      C: 'Mengeluhkan dan menyalahkan tim pengembang aplikasi di grup kantor karena sistem dianggap diluncurkan sebelum benar-benar siap.',
      D: 'Tetap pakai TNDE, catat kendala teknis untuk dilaporkan ke tim TI, dan bagikan tips praktis ke rekan satu unit.',
      E: 'Tetap disiplin menggunakan TNDE untuk tugas Anda sendiri tanpa ikut campur kalau rekan lain masih memakai surat kertas.'
    },
    answer: 'D',
    scores: { A: 2, B: 3, C: 1, D: 5, E: 4 },
    explanation:
      'Pilihan D mendorong peralihan sistem digital berjalan lancar lewat pemakaian rutin, laporan kendala ke tim TI, dan bantuan ke rekan. Pilihan E sudah patuh secara pribadi, tetapi membiarkan rekan seunit tetap tertinggal.',
    tip: 'Saat kantor mulai memakai aplikasi baru, tetap gunakan aplikasinya, kumpulkan daftar kendala untuk tim TI, dan bantu rekan yang masih canggung.'
  },
  {
    id: 286,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Saat hendak mencetak daftar NIK, nomor rekening, dan alamat penerima beasiswa di printer bersama ruangan, Anda melihat banyak lembaran data sensitif milik unit lain tertinggal berserakan di baki printer. Langkah perlindungan data pribadi (UU PDP) mana yang paling tepat?',
    options: {
      A: 'Membiarkan lembaran tersebut di tempatnya lalu langsung mencetak dan menumpuk dokumen Anda di atas baki printer.',
      B: 'Amankan berkas itu untuk dikembalikan tertutup ke pemiliknya, ambil cetakan Anda, lalu usulkan fitur cetak ber-PIN di ruangan.',
      C: 'Memotret lembaran yang tertinggal itu lalu mengirimkannya ke grup kantor supaya pemiliknya cepat sadar dan mengambil.',
      D: 'Langsung membuang seluruh berkas yang tertinggal ke tempat sampah umum ruangan supaya meja printer kembali bersih.',
      E: 'Mengambil hasil cetak milik Anda sendiri saja lalu sekilas mengingatkan rekan meja sebelah secara lisan agar lebih rapi.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 3, E: 4 },
    explanation:
      'Opsi B langsung mengamankan data warga yang tercecer dan mengusulkan pencegahan jangka panjang lewat cetak ber-PIN. Opsi C justru membocorkan data pribadi ke banyak orang di grup, sedangkan E membiarkan berkas sensitif tetap tergeletak.',
    tip: 'Data pribadi warga harus dijaga baik versi digital maupun cetaknya. Jangan pernah memfoto dan mengunggah berkas sensitif ke grup kantor.'
  },
  {
    id: 287,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Anda bergantian memakai komputer loket yang sama dengan staf piket malam. Rekan piket malam mengusulkan agar kata sandi sistem layanan ditulis di kertas tempel samping monitor supaya pergantian shift lebih cepat. Apa tanggapan Anda?',
    options: {
      A: 'Menyetujuinya saja karena ruang kerja tersebut dikunci rapat dan hanya pegawai bagian ini yang bisa masuk ke area meja.',
      B: 'Setuju menempelkan kata sandi asalkan ditulis dalam bentuk singkatan kode lalu ditempel tersembunyi di bawah papan ketik.',
      C: 'Menolak menempelkannya di monitor, tetapi tetap mengirimkan kata sandi akun Anda kepadanya lewat chat pribadi agar praktis.',
      D: 'Tolak tegas praktik menempel atau berbagi kata sandi, lalu ajukan ke tim TI supaya tiap petugas punya akun login sendiri.',
      E: 'Meminta rekan piket malam cukup menghafal kata sandi akun Anda di luar kepala tanpa perlu menulisnya di kertas mana pun.'
    },
    answer: 'D',
    scores: { A: 1, B: 2, C: 3, D: 5, E: 4 },
    explanation:
      'Pilihan D memegang aturan dasar keamanan informasi: kredensial login bersifat pribadi dan jejak akses harus terpisah per pegawai. Pilihan E menghindari catatan terbuka, tetapi tetap melanggar larangan berbagi akun.',
    tip: 'Kata sandi akun kantor tidak boleh ditempel atau dipinjamkan ke rekan. Kalau bekerja bergantian shift, minta akun terpisah ke tim TI.'
  },
  {
    id: 288,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Atasan meminta Anda menyiapkan draf sambutan dan ringkasan tren kebijakan memakai bantuan alat kecerdasan buatan (AI) supaya lebih cepat rampung. Cara mana yang paling aman dan bertanggung jawab di lingkungan ASN?',
    options: {
      A: 'Mengunggah seluruh dokumen rahasia instansi ke layanan AI publik lalu langsung mencetak hasilnya tanpa perlu dicek ulang.',
      B: 'Menolak memakai AI sama sekali dan tetap menulis manual penuh karena hasil AI dianggap tidak asli dan rawan keliru.',
      C: 'Pakai AI sebatas kerangka atau suntingan bahasa tanpa memasukkan data rahasia, lalu cek ulang semua fakta dan regulasinya.',
      D: 'Menyalin penuh tulisan dari AI lalu mengganti beberapa kata di bagian akhir supaya tidak ketahuan dibuat oleh sistem.',
      E: 'Meminta rekan lain yang menjalankan alat AI tersebut agar Anda tidak ikut menanggung kesalahan bila ada data yang meleset.'
    },
    answer: 'C',
    scores: { A: 1, B: 4, C: 5, D: 2, E: 3 },
    explanation:
      'Opsi C memanfaatkan efisiensi AI secara cerdas: data rahasia tetap aman, dan akurasi fakta maupun aturan tetap diperiksa langsung oleh pegawai. Opsi B aman dari kebocoran data, tetapi kurang adaptif terhadap arahan efisiensi kerja.',
    tip: 'Memakai AI untuk kerja kantor sah saja selama data rahasia tidak diunggah dan seluruh fakta serta rujukan aturan tetap diverifikasi ulang.'
  },
  {
    id: 289,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Di sela perjalanan dinas luar kota, Anda mampir ke kafe dan harus segera membuka portal internal kepegawaian berisi data penting. Wi-Fi gratis di kafe tersebut terbuka tanpa kata sandi. Pilihan keamanan digital mana yang paling tepat?',
    options: {
      A: 'Langsung menyambungkan laptop ke Wi-Fi gratis kafe tersebut supaya paket data ponsel pribadi Anda tidak cepat habis.',
      B: 'Tetap memakai Wi-Fi gratis kafe asalkan Anda langsung keluar (logout) dari portal begitu selesai mengunduh datanya.',
      C: 'Menunda pekerjaan portal yang mendesak itu dulu sampai Anda kembali ke kantor tiga hari lagi agar pasti aman.',
      D: 'Menghubungi rekan di kantor untuk login memakai akun Anda, mengunduhkan datanya, lalu mengirimkannya lewat chat biasa.',
      E: 'Hindari Wi-Fi terbuka itu, lalu pakai tethering seluler pribadi bersama VPN resmi instansi untuk mengakses portal.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 4, D: 3, E: 5 },
    explanation:
      'Pilihan E mencegah risiko penyadapan di jaringan publik terbuka sambil memastikan tugas dinas tetap selesai tepat waktu. Pilihan C memang menjaga keamanan data, tetapi mengorbankan pekerjaan yang mendesak.',
    tip: 'Saat harus membuka portal internal di luar kantor, jauhi Wi-Fi publik tanpa sandi. Gunakan tethering pribadi dan VPN resmi kantor.'
  },
  {
    id: 290,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Unit Anda menyimpan ribuan surat keputusan cetak dari sepuluh tahun terakhir. Setiap kali pimpinan butuh data lama, staf harus membongkar lemari berjam-jam. Usulan efisiensi TIK mana yang paling pas Anda ajukan?',
    options: {
      A: 'Susun rencana digitalisasi bertahap dengan format penamaan file dan indeks pencarian di penyimpanan resmi kantor, lalu ajukan ke atasan.',
      B: 'Memindai surat-surat penting sendiri lalu menyimpannya di akun cloud gratis pribadi Anda supaya lebih gampang dicari kapan saja.',
      C: 'Mempertahankan sistem lemari fisik seperti sekarang karena memindai tumpukan arsip lama pasti menyita tenaga dan waktu.',
      D: 'Memusnahkan arsip yang usianya lewat tiga tahun tanpa jadwal retensi arsip supaya ruang lemari kembali lapang.',
      E: 'Menunggu datangnya anggaran pengadaan sistem arsip bernilai miliaran rupiah dari kementerian pusat di tahun mendatang.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 3, D: 1, E: 4 },
    explanation:
      'Langkah A realistis dan aman: digitalisasi dimulai bertahap dengan indeks rapi di penyimpanan resmi instansi. Pilihan E menunggu sistem resmi, tetapi terlalu pasif ketika pembenahan sederhana bisa langsung dimulai.',
    tip: 'Perbaikan arsip digital tidak harus menunggu proyek besar. Mulai bertahap dengan penamaan berkas rapi di penyimpanan resmi kantor, jangan di akun pribadi.'
  },
  {
    id: 291,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Sebuah nomor tak dikenal mengirim pesan singkat mengaku sebagai pimpinan instansi Anda. Pengirimnya mendesak Anda mengirim berkas kontrak kerja dan mentransfer dana operasional darurat dalam 15 menit. Apa tindakan Anda?',
    options: {
      A: 'Langsung mengirim berkas kontraknya dulu supaya tidak dinilai lamban atau membangkang perintah pimpinan di saat mendesak.',
      B: 'Abaikan desakannya, konfirmasi langsung ke nomor resmi atau sekretaris pimpinan, lalu laporkan upaya penipuan itu ke tim TI.',
      C: 'Membalas pesan nomor asing itu dengan menanyakan nama lengkap dan jabatan pimpinan untuk mengecek apakah ia asli.',
      D: 'Mendiamkan pesan tersebut lalu memblokir nomor pengirimnya dari ponsel Anda tanpa perlu memberi tahu rekan lain.',
      E: 'Meneruskan tangkapan layar nomor pengirim itu ke grup kantor sambil bertanya apakah pimpinan baru saja ganti nomor.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 2, D: 4, E: 3 },
    explanation:
      'Pilihan B memutus modus penipuan mengatasnamakan pimpinan lewat verifikasi ke jalur resmi berbeda dan laporan ke tim TI agar pegawai lain ikut terlindungi. Pilihan D aman untuk diri sendiri, tetapi membiarkan rekan lain tetap jadi sasaran.',
    tip: 'Pesan mendesak yang mengaku pimpinan adalah ciri klasik penipuan. Jangan ikuti permintaannya, cek lewat jalur resmi yang sudah Anda kenal, lalu lapor tim TI.'
  },
  {
    id: 292,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Tim media sosial kantor berencana membuat video pendek edukasi layanan agar dilirik anak muda. Seorang rekan mengusulkan memakai lagu populer tanpa izin hak cipta dan merekam wajah pemohon layanan dari dekat tanpa bertanya dulu. Bagaimana tanggapan Anda?',
    options: {
      A: 'Mendukung penuh rencananya asalkan hasil videonya menarik dan jumlah penonton akun resmi instansi cepat naik.',
      B: 'Menolak seluruh rencana video edukasi karena akun resmi instansi pemerintah sebaiknya cukup mengunggah teks pengumuman kaku.',
      C: 'Tetap merekam wajah pemohon dulu saat syuting, lalu baru memburamkannya kalau nanti ada warga yang protes setelah tayang.',
      D: 'Menyetujui penggunaan lagu populer tanpa izin itu dengan alasan akun instansi pemerintah tidak dipakai mencari keuntungan.',
      E: 'Dukung ide videonya, tetapi pakai musik berlisensi resmi atau bebas royalti dan minta izin tertulis sebelum merekam wajah warga.'
    },
    answer: 'E',
    scores: { A: 1, B: 3, C: 4, D: 2, E: 5 },
    explanation:
      'Pilihan E tetap mendorong konten edukasi yang segar, sambil mematuhi aturan hak cipta dan privasi pemohon sejak awal produksi. Pilihan C mencoba jalan tengah, tetapi tetap melanggar hak persetujuan warga.',
    tip: 'Konten media sosial kantor boleh mengikuti tren, asal audio memakai lisensi sah dan pengambilan wajah warga mendapat izin sejak awal.'
  },
  {
    id: 293,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Anda menemukan celah (bug) pada formulir web layanan kantor: jika angka di alamat URL diubah, sebagian data pendaftar lain ikut tampil di layar. Sebagai ASN, langkah mana yang paling tepat?',
    options: {
      A: 'Mengunggah temuan celah itu ke media sosial pribadi supaya masyarakat ikut waspada dan tim TI terpaksa bergerak cepat.',
      B: 'Mencoba mengubah angka URL berkali-kali untuk membuka lebih banyak data warga agar bisa membuktikan seberapa parah celahnya.',
      C: 'Membiarkannya saja dan langsung menutup peramban karena memperbaiki situs web kantor berada di luar uraian tugas Anda.',
      D: 'Catat temuannya seperlunya tanpa menyalin data warga, lalu laporkan tertutup ke tim TI dan pimpinan agar segera ditambal.',
      E: 'Memberi tahu rekan satu ruangan tentang alamat URL tersebut supaya mereka juga bisa ikut mengecek dari komputer masing-masing.'
    },
    answer: 'D',
    scores: { A: 2, B: 1, C: 3, D: 5, E: 4 },
    explanation:
      'Opsi D menjalankan pelaporan celah keamanan yang benar: tidak mengeksploitasi data warga dan langsung mengabari tim TI secara tertutup. Opsi A justru membuka celah tersebut ke publik sebelum sempat diperbaiki.',
    tip: 'Menemukan bug kebocoran data di situs kantor? Jangan dites lebih jauh dan jangan disebar. Dokumentasikan seperlunya lalu lapor tertutup ke tim TI.'
  },
  {
    id: 294,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Saat rapat evaluasi bulanan daring bersama kantor cabang seluruh kabupaten, berkas presentasi sering tertukar versinya karena dikirim bolak-balik lewat grup chat. Solusi TIK mana yang paling efektif?',
    options: {
      A: 'Gunakan satu folder kolaborasi di penyimpanan awan resmi instansi dengan hak akses jelas dan aturan penamaan versi berkas.',
      B: 'Meminta semua kantor cabang mencetak berkas paparannya lalu mengirimkannya lewat jasa kurir sehari sebelum rapat dimulai.',
      C: 'Menugaskan satu staf untuk lembur tiap malam mengumpulkan dan menggabungkan ulang semua file kiriman dari grup chat.',
      D: 'Meminta setiap cabang cukup membagikan layar komputer masing-masing saat rapat tanpa perlu mengumpulkan file ke panitia.',
      E: 'Melarang seluruh cabang mengirim revisi berkas apa pun meskipun ditemukan angka keliru beberapa jam menjelang rapat.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 3, D: 4, E: 2 },
    explanation:
      'Pilihan A membereskan masalah file beda versi lewat satu sumber berkas bersama di cloud resmi kantor. Pilihan D memang menghindari salah kirim di grup, tetapi menyulitkan penggabungan data antarunit.',
    tip: 'Kalau file kerja lintas cabang sering beda versi, pindahkan ke satu folder cloud resmi dengan hak akses dan format nama berkas yang seragam.'
  },
  {
    id: 295,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Komputer kantor Anda menampilkan pemberitahuan pembaruan keamanan sistem yang butuh sekitar 15 menit. Saat itu tidak ada layanan darurat yang terhenti, tetapi rekan sebelah menyarankan menunda terus pembaruan karena dianggap merepotkan. Apa sikap Anda?',
    options: {
      A: 'Mematikan fitur pembaruan otomatis secara permanen di pengaturan agar komputer tidak pernah lagi meminta mulai ulang.',
      B: 'Menundanya terus sampai suatu hari komputer benar-benar bermasalah atau mulai terasa lambat terkena virus.',
      C: 'Jalankan pembaruan di jeda kerja yang aman setelah semua file disimpan, lalu ingatkan rekan soal pentingnya tambalan keamanan.',
      D: 'Langsung menekan tombol mulai ulang saat itu juga meskipun printer sedang mencetak dokumen antrean warga.',
      E: 'Membiarkan saja pemberitahuan itu muncul di layar sampai teknisi tim TI keliling mengecek komputer satu per satu.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 3, E: 4 },
    explanation:
      'Opsi C menjaga keamanan perangkat tetap mutakhir di waktu yang tidak mengganggu warga sekaligus menularkan kebiasaan aman ke rekan. Opsi E terlalu bergantung pada tim TI padahal pembaruan rutin bisa dilakukan sendiri.',
    tip: 'Jangan tunda pembaruan keamanan komputer kantor. Jalankan di jeda yang tidak mengganggu layanan dan pastikan pekerjaan sudah tersimpan.'
  },
  {
    id: 296,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Seorang rekan mengunduh perangkat lunak edit video bajakan (crack) dari situs tidak resmi dan hendak memasangnya di komputer kantor agar bisa menyunting video kegiatan tanpa biaya. Apa tindakan Anda?',
    options: {
      A: 'Ingatkan baik-baik bahwa aplikasi bajakan melanggar hukum dan rawan malware, lalu tawarkan opsi sumber terbuka atau minta lisensi ke tim TI.',
      B: 'Membiarkannya memasang aplikasi bajakan itu selama hasil editan videonya murni dipakai untuk laporan kegiatan instansi.',
      C: 'Ikut meminta salinan file bajakan tersebut ke laptop dinas Anda supaya format penyuntingan video seluruh tim sama.',
      D: 'Menyarankan ia memasang aplikasi bajakan itu saat kabel internet kantor dicabut saja supaya dianggap aman dari virus.',
      E: 'Langsung mendatangi mejanya lalu menghapus file unduhan di komputernya tanpa berbicara sepatah kata pun.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 1, D: 3, E: 4 },
    explanation:
      'Pilihan A mencegah pelanggaran hak cipta sekaligus masuknya malware ke jaringan kantor, disertai solusi legal yang langsung bisa dipakai. Pilihan E mencegah risiko, tetapi caranya sepihak dan tidak memberi alternatif.',
    tip: 'Aplikasi bajakan di komputer kantor berisiko hukum dan rentan malware. Arahkan rekan ke perangkat lunak gratis legal atau ajukan lisensi resmi ke tim TI.'
  },
  {
    id: 297,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Anda ditugaskan mengelola chatbot dan WhatsApp resmi layanan publik. Di hari-hari tertentu, ratusan warga menanyakan syarat layanan yang sama persis hingga balasan manual menumpuk dan lambat. Langkah TIK mana yang paling tepat?',
    options: {
      A: 'Membalas pesan yang paling atas secara acak saja karena secara manusiawi tidak mungkin menjawab semua warga satu per satu.',
      B: 'Menonaktifkan sementara nomor layanan WhatsApp tersebut lalu mengumumkan agar warga datang langsung ke kantor saja.',
      C: 'Susun daftar jawaban otomatis (FAQ) untuk pertanyaan berulang di sistem resmi, dan sediakan sambungan ke petugas untuk kasus khusus.',
      D: 'Mengusulkan perekrutan lima pegawai tambahan khusus untuk mengetik balasan pesan syarat yang sama sepanjang hari.',
      E: 'Mengaktifkan satu pesan balasan otomatis bahwa petugas sedang sibuk tanpa mencantumkan informasi syarat layanan sama sekali.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 4, E: 3 },
    explanation:
      'Pilihan C memangkas antrean pesan berulang lewat FAQ otomatis, namun tetap menyediakan petugas manusia saat warga menghadapi kasus unik. Pilihan D menambah biaya pegawai untuk pekerjaan yang sebenarnya bisa diotomatisasi.',
    tip: 'Untuk pertanyaan warga yang berulang di kanal digital, pakai FAQ otomatis lalu tetap buka jalur ke petugas bagi keluhan yang butuh penanganan khusus.'
  },
  {
    id: 298,
    section: 'TKP',
    subtopic: 'TIK',
    question:
      'Anda menemukan sebuah flashdisk tak bertuan tergeletak di kursi lobi pelayanan. Rekan Anda mengusulkan mencolokkannya ke komputer kerja untuk melihat isi berkasnya supaya tahu siapa pemiliknya. Tindakan mana yang paling aman?',
    options: {
      A: 'Langsung mencolokkannya ke komputer kerja Anda untuk mengecek nama dokumen di dalamnya agar cepat kembali ke pemilik.',
      B: 'Jangan colokkan ke komputer karena rawan malware; serahkan ke resepsionis atau keamanan, atau minta tim TI memeriksanya.',
      C: 'Membawanya pulang lalu mencolokkannya ke laptop pribadi Anda di rumah saja supaya jaringan komputer kantor tetap aman.',
      D: 'Langsung membuang flashdisk tersebut ke tempat sampah lobi karena dianggap barang tertinggal yang berbahaya.',
      E: 'Menyimpannya diam-diam di dalam laci meja Anda selama sebulan sambil menunggu apakah ada pengunjung yang datang mencari.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 2, D: 3, E: 4 },
    explanation:
      'Opsi B melindungi jaringan kantor dari risiko malware lewat USB tak dikenal sekaligus mengembalikan barang temuan lewat meja informasi resmi. Opsi E aman dari virus, tetapi membuat pemilik sah kesulitan melacak barangnya.',
    tip: 'Flashdisk temuan di tempat umum bisa membawa malware. Jangan dicolokkan ke komputer kantor maupun pribadi, cukup serahkan ke keamanan atau tim TI.'
  },

  // === PROFESIONALISME (299 - 314) ===
  {
    id: 299,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Syukuran keluarga di rumah sudah lama dijadwalkan Sabtu pagi. Jumat sorenya banjir melanda wilayah binaan Anda dan instansi memanggil tim reaksi cepat yang membutuhkan keahlian Anda mulai Sabtu pagi. Keputusan mana yang paling tepat?',
    options: {
      A: 'Mematikan ponsel sejak Jumat malam lalu pura-pura baru melihat pesan surat tugas setelah acara keluarga selesai.',
      B: 'Menolak panggilan tugas tersebut karena hari Sabtu merupakan hari libur resmi di luar jam dinas pegawai negeri.',
      C: 'Tetap mengikuti acara syukuran keluarga di rumah sampai tengah hari, lalu baru menyusul ke lokasi banjir bila masih sempat.',
      D: 'Jelaskan darurat banjir ke keluarga, atur ulang atau serahkan persiapan acara di rumah, lalu hadir penuh di posko.',
      E: 'Datang sebentar ke lokasi bencana untuk mengisi absensi tim lalu segera izin pulang kembali ke acara keluarga.'
    },
    answer: 'D',
    scores: { A: 1, B: 2, C: 4, D: 5, E: 3 },
    explanation:
      'Pilihan D menempatkan panggilan darurat kemanusiaan di urutan pertama tanpa mengabaikan komunikasi hangat dengan keluarga. Pilihan C tetap berusaha datang, tetapi terlambat saat tanggap darurat membutuhkan gerak cepat.',
    tip: 'Saat acara pribadi bentrok dengan panggilan darurat bencana, bicarakan baik-baik dengan keluarga lalu utamakan tugas lapangan secara penuh.'
  },
  {
    id: 300,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Atasan baru di unit Anda terkenal sangat disiplin, rinci, dan sering memberi koreksi tajam kalau draf laporan belum sesuai standarnya. Beberapa rekan mulai mengeluh dan sengaja memperlambat kerja. Bagaimana sikap Anda?',
    options: {
      A: 'Ikut mengeluhkan gaya kerja atasan baru itu di kantin supaya tetap kompak dengan rekan-rekan satu ruangan.',
      B: 'Segera mengajukan permohonan pindah ke bagian lain yang atasannya lebih santai dalam memeriksa laporan harian.',
      C: 'Mengerjakan tugas sekadar selesai saja karena merasa sebaik apa pun hasilnya ujung-ujungnya tetap akan dicoret ulang.',
      D: 'Tetap menuruti semua instruksinya secara kaku meski dengan hati tertekan dan enggan bertanya soal poin revisi.',
      E: 'Jadikan standar tingginya bahan meningkatkan ketelitian, pelajari setiap poin koreksinya, dan jaga mutu kerja Anda.'
    },
    answer: 'E',
    scores: { A: 2, B: 3, C: 1, D: 4, E: 5 },
    explanation:
      'Opsi E melihat ketegasan atasan sebagai kesempatan mengasah ketelitian dan mutu laporan. Opsi D tetap patuh bekerja, tetapi pasif dan tidak mengambil pelajaran dari setiap masukan koreksi.',
    tip: 'Mendapat atasan yang teliti dan tegas? Gunakan setiap koreksinya untuk menaikkan standar kerja Anda, jangan ikut turun semangat.'
  },
  {
    id: 301,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda dipercaya memegang anggaran kegiatan sosialisasi lapangan. Pemilik katering menawarkan menaikkan nominal di kuitansi dari harga asli, dengan dalih selisihnya bisa dipakai untuk biaya tak terduga panitia. Apa tindakan Anda?',
    options: {
      A: 'Menyetujui tawarannya karena uang selisihnya dipakai untuk operasional panitia di lapangan dan tidak masuk kantong pribadi.',
      B: 'Setuju menaikkan angkanya sedikit saja supaya selisihnya tidak terlalu mencolok ketika berkas diperiksa auditor.',
      C: 'Menyerahkan urusan tanda tangan kuitansi pembayaran ke staf lain supaya nama Anda tidak tercatat di bukti pengeluaran.',
      D: 'Tolak tegas penggelembungan nota (mark-up), minta kuitansi sesuai harga asli, dan catat pertanggungjawaban apa adanya.',
      E: 'Langsung membatalkan seluruh acara sosialisasi karena merasa kecewa dan tidak percaya lagi pada penyedia katering.'
    },
    answer: 'D',
    scores: { A: 1, B: 2, C: 3, D: 5, E: 4 },
    explanation:
      'Pilihan D menolak segala bentuk mark-up dengan tetap melanjutkan kegiatan sesuai jadwal dan bukti pengeluaran riil. Pilihan E bersih dari kecurangan, tetapi terlalu reaktif sampai membatalkan agenda publik.',
    tip: 'Menggelembungkan kuitansi tetap pelanggaran meski dananya masuk kas panitia. Nominal bukti belanja wajib sesuai harga transaksi asli.'
  },
  {
    id: 302,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Dua pegawai di subbagian Anda cuti melahirkan bersamaan sehingga beban kerja naik tajam, sementara tenggat laporan triwulan tetap sama. Sebagai pegawai yang tersisa, langkah mana yang paling profesional?',
    options: {
      A: 'Terus mengeluhkan kurangnya tenaga di tiap rapat koordinasi tanpa membawa usulan pembagian tugas sementara.',
      B: 'Membiarkan tenggat laporan terlewat saja karena berkurangnya personel bukan akibat kelalaian pegawai yang tinggal.',
      C: 'Meminta kedua rekan yang sedang cuti melahirkan tetap mengerjakan sebagian rekap laporan mereka dari rumah.',
      D: 'Memaksakan diri menanggung seluruh pekerjaan sendirian tanpa melapor ke atasan walaupun kualitas hasilnya turun.',
      E: 'Atur ulang prioritas bareng rekan dan atasan, bagi beban sementara yang masuk akal, lalu jaga mutu laporan tetap tepat waktu.'
    },
    answer: 'E',
    scores: { A: 2, B: 1, C: 3, D: 4, E: 5 },
    explanation:
      'Jawaban paling tepat adalah E: beban kerja dikelola bersama atasan dan rekan lewat prioritas yang realistis agar tenggat dan akurasi sama-sama aman. Pilihan D tampak gigih, tetapi rawan kelelahan dan menurunkan mutu.',
    tip: 'Ketika tim berkurang dan kerjaan menumpuk, jangan dipikul diam-diam sendiri. Ajak atasan dan rekan menyusun ulang prioritas dan pembagian tugas.'
  },
  {
    id: 303,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda ASN pemerintah daerah, sementara kakak kandung Anda mencalonkan diri sebagai anggota legislatif. Ia meminta Anda ikut menemani rapat tim pemenangan di rumah orang tua pada malam hari. Bagaimana sikap Anda?',
    options: {
      A: 'Tolak halus ajakan rapat tim sukses, jelaskan aturan netralitas ASN, dan tetap jaga akrab sebagai saudara di luar politik.',
      B: 'Ikut duduk mendengarkan di ruang rapat tanpa memakai seragam dinas dan selalu menghindar setiap ada sesi foto bareng.',
      C: 'Membantu menyusun strategi kampanye dari rumah secara diam-diam tanpa pernah hadir langsung di pertemuan tim sukses.',
      D: 'Memutuskan semua komunikasi dan berhenti bertemu kakak kandung Anda sementara sampai masa pemilu selesai sepenuhnya.',
      E: 'Mendadak mengajukan cuti di luar tanggungan negara supaya Anda leluasa ikut membantu rapat dan kampanye keluarga.'
    },
    answer: 'A',
    scores: { A: 5, B: 2, C: 1, D: 4, E: 3 },
    explanation:
      'Pilihan A memegang ketat aturan netralitas ASN meski di luar jam kerja dan menyangkut keluarga dekat, tanpa merusak tali persaudaraan. Pilihan D menjaga netralitas, tetapi berlebihan sampai memutus hubungan keluarga.',
    tip: 'Netralitas ASN berlaku penuh termasuk di luar jam dinas dan saat kerabat mencalonkan diri. Tolak halus kegiatan politiknya, tetapi jaga silaturahmi keluarga.'
  },
  {
    id: 304,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda tidak sengaja salah ketik nomor induk seorang penerima manfaat pada surat keputusan penting yang sudah naik ke meja penandatanganan. Kesalahan itu baru Anda sadari sebelum surat diterbitkan ke publik. Apa yang Anda lakukan?',
    options: {
      A: 'Membiarkan suratnya terbit dulu dan baru mengurus ralat kalau nanti penerima manfaat datang melapor ke kantor.',
      B: 'Menyalahkan staf penginput data awal di depan rekan lain supaya kesalahan tidak mengarah ke meja pemeriksaan Anda.',
      C: 'Segera konfirmasi ke bagian penandatanganan untuk revisi resmi sebelum terbit, lalu buat daftar periksa (checklist) agar tak terulang.',
      D: 'Menunggu surat selesai ditandatangani dulu lalu mencoret dan membetulkan angkanya manual memakai pulpen.',
      E: 'Menghapus diam-diam file lama lalu mencetak surat pengganti baru tanpa perlu memberi tahu atasan soal kesalahan ketik tadi.'
    },
    answer: 'C',
    scores: { A: 2, B: 1, C: 5, D: 3, E: 4 },
    explanation:
      'Langkah C jujur dan cepat memperbaiki dokumen lewat jalur resmi sebelum terlanjur keluar, ditambah checklist pencegahan. Pilihan E memang memperbaiki sebelum terbit, tetapi menutup-nutupi proses koreksi dari atasan.',
    tip: 'Begitu sadar ada salah ketik pada dokumen resmi sebelum terbit, segera lapor untuk revisi resmi dan pasang checklist pemeriksaan di meja Anda.'
  },
  {
    id: 305,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Peraturan baru di bidang kerja Anda baru saja terbit dan mengubah cukup banyak metode analisis teknis yang selama ini Anda pakai. Kantor belum menjadwalkan bimtek dalam waktu dekat. Apa langkah pengembangan diri paling tepat?',
    options: {
      A: 'Tetap memakai metode analisis lama seperti biasa sampai instansi mengadakan bimbingan teknis resmi buat seluruh pegawai.',
      B: 'Unduh dan pelajari aturan baru secara mandiri, diskusikan dengan rekan sejawat, lalu sesuaikan cara kerja Anda.',
      C: 'Meminta atasan menunda seluruh pekerjaan analisis teknis sampai kantor mendatangkan konsultan luar untuk melatih tim.',
      D: 'Cukup membaca judul dan ringkasan poin besar peraturannya saja tanpa mendalami perubahan hitungan teknis di dalamnya.',
      E: 'Menunggu rekan lain selesai mempelajari aturan itu lebih dulu baru nanti meminta dan menyalin hasil penyesuaian mereka.'
    },
    answer: 'B',
    scores: { A: 3, B: 5, C: 2, D: 1, E: 4 },
    explanation:
      'Pilihan B menunjukkan kemandirian belajar dan kecepatan beradaptasi terhadap perubahan regulasi tanpa menunggu pelatihan formal. Pilihan E masih mau menyesuaikan diri, tetapi terlalu bergantung pada kerja keras rekan lain.',
    tip: 'Kalau aturan teknis berubah dan belum ada jadwal pelatihan, pelajari langsung peraturannya, bahas bersama rekan sejawat, lalu terapkan.'
  },
  {
    id: 306,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda mendapat surat tugas dinas tiga hari ke kabupaten sebelah untuk memantau proyek pembangunan. Ternyata seluruh pemeriksaan dan dokumentasi lapangan selesai tuntas pada sore hari kedua. Bagaimana tindakan Anda?',
    options: {
      A: 'Lapor ke atasan, segera pulang ke kantor untuk menyusun laporan, dan klaim biaya perjalanan sesuai hari riil (at cost).',
      B: 'Tetap menginap di hotel sampai hari ketiga sore sambil jalan-jalan mumpung surat tugas resminya memang tiga hari.',
      C: 'Pulang ke kota asal pada hari kedua sore, tetapi tetap menagihkan penuh uang harian dan tagihan penginapan hari ketiga.',
      D: 'Sengaja mengulur-ulur jadwal pemeriksaan lapangan sejak hari pertama supaya pekerjaan baru benar-benar habis di hari ketiga.',
      E: 'Langsung pulang ke rumah pada hari kedua sore lalu beristirahat di rumah sepanjang hari ketiga tanpa melapor ke kantor.'
    },
    answer: 'A',
    scores: { A: 5, B: 3, C: 1, D: 4, E: 2 },
    explanation:
      'Opsi A menaati aturan keuangan perjalanan dinas (at cost) dan menjaga disiplin jam kerja dengan melapor kembali ke kantor. Opsi C melanggar pertanggungjawaban anggaran, sedangkan D terlihat rapi secara berkas namun membuang waktu dan biaya negara.',
    tip: 'Tugas luar kota selesai lebih cepat dari jadwal surat tugas? Lapor atasan, kembali kerja, dan pertanggungjawabkan biaya sesuai hari sebenarnya.'
  },
  {
    id: 307,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Seorang atasan meminta Anda mengubah kesimpulan laporan pemeriksaan lapangan agar proyek yang belum memenuhi spesifikasi teknis terlihat selesai 100 persen demi mengejar serapan anggaran akhir tahun. Sikap Anda?',
    options: {
      A: 'Langsung mengubah angka kesimpulan sesuai arahan karena pegawai wajib mematuhi setiap perintah atasan di lingkungan dinas.',
      B: 'Bersedia mengubah laporan tersebut dengan syarat atasan mau menandatangani surat jaminan tanggung jawab pribadi di atas meterai.',
      C: 'Tolak manipulasi data dengan sopan namun tegas, tunjukkan bukti lapangan serta risiko hukumnya, lalu usulkan percepatan perbaikan yang sah.',
      D: 'Membocorkan dan mempublikasikan permintaan atasan itu ke media massa supaya cepat mendapat perhatian masyarakat luas.',
      E: 'Memilih diam tidak membantah, tetapi sengaja menahan laporan itu dan tidak mengumpulkannya sampai tutup tahun anggaran.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 4, E: 3 },
    explanation:
      'Pilihan C menjaga integritas data berdasarkan bukti lapangan, menyampaikannya dengan sopan ke atasan, dan tetap menawarkan jalan perbaikan yang legal. Pilihan D menolak kecurangan, tetapi melewati jalur pengawasan internal kantor.',
    tip: 'Diperintah mengubah data atau laporan tidak sesuai fakta? Tolak dengan tenang disertai bukti lapangan dan risiko hukum, lalu tawarkan solusi perbaikan sah.'
  },
  {
    id: 308,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Di tengah kesibukan kantor, ada kesempatan mengikuti sertifikasi profesi daring resmi yang cocok dengan jabatan fungsional Anda. Jadwal kelasnya dua kali seminggu pada sore hari seusai jam kerja. Apa keputusan Anda?',
    options: {
      A: 'Melewatkan kesempatan itu karena waktu di luar jam kantor sebaiknya dipakai penuh untuk beristirahat tanpa beban belajar.',
      B: 'Hanya mau mendaftar bila kantor bersedia menanggung seluruh biaya pendaftaran sekaligus memberi dispensasi pulang lebih awal.',
      C: 'Tetap mendaftar dulu supaya dapat sertifikatnya, tetapi sering membolos kelas dan cukup menonton rekaman menjelang ujian.',
      D: 'Menundanya sampai mendekati jadwal pengusulan kenaikan pangkat nanti baru mulai mencari kelas sertifikasi sejenis.',
      E: 'Ikuti sertifikasi tersebut dengan mengatur waktu kerja dan belajar sore agar ilmu barunya langsung meningkatkan mutu kerja.'
    },
    answer: 'E',
    scores: { A: 1, B: 3, C: 2, D: 4, E: 5 },
    explanation:
      'Pilihan E menunjukkan kemauan belajar aktif di luar jam dinas tanpa mengganggu kewajiban rutin. Pilihan D masih peduli peningkatan kompetensi, tetapi baru bergerak ketika butuh syarat kenaikan pangkat.',
    tip: 'Pengembangan diri yang baik dilakukan sebelum kepepet syarat pangkat, dijaga konsistensinya, dan tidak mengganggu jam dinas.'
  },
  {
    id: 309,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anak Anda mendadak demam tinggi pagi ini sehingga harus dibawa ke klinik, tepat di hari Anda dijadwalkan menjadi narasumber rapat teknis internal pukul 10.00. Tindakan mana yang paling bertanggung jawab?',
    options: {
      A: 'Langsung tidak masuk kantor tanpa memberi kabar ke siapa pun agar pikiran Anda fokus penuh menemani anak di klinik.',
      B: 'Kabari atasan dan tim sepagi mungkin soal kondisi anak, kirimkan bahan paparan lengkap, dan koordinasikan rekan pengganti.',
      C: 'Tetap memaksakan diri berangkat ke kantor dan meninggalkan anak yang sedang demam tinggi sendirian di klinik.',
      D: 'Meminta panitia membatalkan seluruh jadwal rapat teknis hari itu sampai anak Anda benar-benar pulih kembali.',
      E: 'Baru mengirim pesan singkat lima menit sebelum pukul 10.00 bahwa Anda berhalangan hadir karena ada urusan mendadak.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 3, D: 2, E: 4 },
    explanation:
      'Opsi B menjaga keberlangsungan rapat lewat kabar dini, penyerahan bahan lengkap, dan penyiapan pengganti saat menghadapi darurat keluarga. Opsi E memang memberi kabar, tetapi terlalu mepet sehingga tim kewalahan.',
    tip: 'Saat darurat keluarga menabrak agenda penting kantor, kabari seawal mungkin, kirim materi lengkapnya, dan bantu siapkan pengganti.'
  },
  {
    id: 310,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda melihat rekan kerja memakai mobil dinas berpelat merah milik kantor di akhir pekan untuk berlibur bersama keluarganya ke luar kota. Bagaimana sikap Anda?',
    options: {
      A: 'Ikut meminjam mobil dinas tersebut di akhir pekan berikutnya karena menganggap kebiasaan itu sudah lumrah di kantor.',
      B: 'Memotret mobil dinas itu di lokasi wisata lalu mengunggahnya ke media sosial publik supaya viral dan ditindak cepat.',
      C: 'Memilih diam dan pura-pura tidak tahu karena Anda tidak ingin suasana pertemanan di ruangan kerja jadi renggang.',
      D: 'Ingatkan pribadi bahwa mobil dinas khusus untuk urusan kantor; bila masih diulang, laporkan ke pengelola aset atau atasan.',
      E: 'Menceritakan kejadian itu di ruang makan kantor saat jam istirahat supaya pegawai lain ikut tahu kelakuannya.'
    },
    answer: 'D',
    scores: { A: 1, B: 4, C: 3, D: 5, E: 2 },
    explanation:
      'Pilihan D menjaga tertib aset negara lewat teguran pribadi yang santun dulu, baru naik ke pengelola aset atau atasan bila terulang. Pilihan B berani menentang penyalahgunaan, tetapi mempermalukan instansi di ruang publik sebelum menempuh jalur internal.',
    tip: 'Melihat rekan memakai aset negara untuk liburan pribadi, tegur empat mata lebih dulu. Kalau tetap berulang, laporkan ke pengelola aset atau atasan.'
  },
  {
    id: 311,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Menjelang tutup bulan, tiga pekerjaan datang bersamaan: bahan rapat kepala dinas untuk besok pagi, verifikasi berkas warga tenggat lusa, dan merapikan arsip tahun lalu yang tidak mendesak. Bagaimana Anda mengaturnya?',
    options: {
      A: 'Merapikan arsip tahun lalu lebih dulu karena pekerjaannya paling ringan dan cepat memberi rasa selesai.',
      B: 'Urutkan berdasar tenggat dan dampak: selesaikan bahan rapat besok pagi dulu, lanjut berkas warga, baru rapikan arsip.',
      C: 'Mengerjakan ketiganya bergantian setiap setengah jam sekali supaya semua pekerjaan terlihat ikut bergerak bareng.',
      D: 'Cukup menyelesaikan bahan rapat kepala dinas lalu mengembalikan dua tugas sisanya ke atasan karena jadwal terlalu padat.',
      E: 'Langsung mengajukan lembur beberapa hari ke depan tanpa menyusun urutan mana tugas yang harus rampung lebih dulu.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 3, D: 2, E: 4 },
    explanation:
      'Pilihan B menyusun urutan kerja berdasarkan tingkat mendesak dan dampaknya sehingga seluruh tugas rampung tepat waktu. Pilihan E menunjukkan kemauan bekerja keras, tetapi belum menata prioritas.',
    tip: 'Saat beberapa tugas menumpuk, susun urutan dari yang paling dekat tenggat dan paling besar dampaknya, baru ke pekerjaan rutin.'
  },
  {
    id: 312,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda menjadi panitia seleksi penerimaan pegawai non-ASN. Mantan dosen yang dulu banyak membantu kelulusan kuliah Anda menelepon pribadi, menitipkan nama keponakannya supaya dibantu lolos wawancara. Apa sikap Anda?',
    options: {
      A: 'Membantu menaikkan sedikit nilai wawancaranya sebagai bentuk terima kasih kepada mantan dosen yang dulu berjasa besar.',
      B: 'Membocorkan daftar pertanyaan wawancara lebih dulu kepadanya supaya ia tampak lolos dari jawabannya sendiri.',
      C: 'Menolak keras dengan nada tinggi lalu memutus hubungan dengan mantan dosen karena merasa nama baik Anda terancam.',
      D: 'Tolak halus titipannya dengan penuh hormat, jelaskan aturan seleksi yang adil, lalu laporkan potensi benturan kepentingan ke ketua panitia.',
      E: 'Tetap ikut menguji keponakannya dengan niat menilai adil tanpa memberi tahu ketua panitia bahwa Anda mengenal keluarganya.'
    },
    answer: 'D',
    scores: { A: 1, B: 2, C: 3, D: 5, E: 4 },
    explanation:
      'Opsi D menolak titipan secara hormat sekaligus melaporkan potensi benturan kepentingan ke ketua panitia agar proses seleksi bersih dari kecurigaan. Opsi E berniat adil, tetapi diam soal hubungan kedekatan tetap menyisakan risiko konflik kepentingan.',
    tip: 'Dalam panitia seleksi, kalau ada keluarga atau kenalan dekat ikut mendaftar, tolak titipan dengan hormat dan sampaikan kedekatan itu ke ketua panitia.'
  },
  {
    id: 313,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Pada evaluasi semester, unit Anda gagal mencapai satu target utama akibat telatnya kiriman data dari beberapa pihak, termasuk sebagian kecil keterlambatan dari meja Anda. Ketika pimpinan menanyakan penyebabnya di rapat, apa sikap Anda?',
    options: {
      A: 'Akui jujur bagian keterlambatan dari meja Anda tanpa menyalahkan pihak lain, jelaskan sebabnya, lalu usulkan jadwal pantau baru.',
      B: 'Cukup menyoroti keterlambatan dari unit lain saja supaya catatan kinerja bagian Anda tetap terlihat aman di mata pimpinan.',
      C: 'Duduk diam sepanjang rapat sambil berharap pimpinan tidak menanyakan rincian keterlambatan dari masing-masing meja.',
      D: 'Mengakui keterlambatan Anda sambil menimpali bahwa target yang dipasang pimpinan sejak awal memang terlalu tinggi.',
      E: 'Meminta maaf berkali-kali di depan peserta rapat atas keterlambatan itu tanpa membawa rencana perbaikan untuk semester depan.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 2, D: 3, E: 4 },
    explanation:
      'Pilihan A mengakui andil kesalahan secara jujur diikuti usulan jadwal pemantauan supaya semester depan tidak terulang. Pilihan E berani meminta maaf, tetapi berhenti di penyesalan tanpa rencana perbaikan.',
    tip: 'Saat evaluasi gagal dan ada andil keterlambatan dari Anda, akui apa adanya tanpa mencari kambing hitam, lalu bawa rencana perbaikannya.'
  },
  {
    id: 314,
    section: 'TKP',
    subtopic: 'Profesionalisme',
    question:
      'Anda punya keahlian desain grafis untuk proyek sampingan berbayar di luar jam dinas. Pukul 10.00 pagi saat Anda bertugas di kantor dengan beban kerja normal, klien pribadi meminta revisi mendesak. Apa yang Anda lakukan?',
    options: {
      A: 'Langsung mengerjakan revisi klien pribadi memakai komputer kantor mumpung atasan sedang rapat di luar ruangan.',
      B: 'Izin lama ke toilet sambil membuka aplikasi edit desain di ponsel pribadi agar klien tidak menunggu lama.',
      C: 'Meminta rekan sebelah mengawasi pekerjaan meja Anda sebentar supaya Anda bisa fokus membereskan revisi klien.',
      D: 'Menunggu jam makan siang lalu mengerjakan revisi klien tersebut memakai aplikasi desain berlisensi milik komputer kantor.',
      E: 'Beri tahu klien bahwa revisi baru bisa dikerjakan sepulang jam dinas memakai perangkat pribadi Anda sendiri.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
    explanation:
      'Pilihan E memisahkan tegas jam dinas serta perangkat kantor dari urusan sampingan pribadi. Pilihan D sudah menunggu jam istirahat, tetapi tetap salah memakai aplikasi berlisensi milik kantor untuk pekerjaan komersial pribadi.',
    tip: 'Pekerjaan sampingan di luar kantor tetap boleh dilakukan asal sepenuhnya di luar jam dinas dan memakai perangkat serta lisensi milik pribadi.'
  },

  // === ANTI RADIKALISME (315 - 330) ===
  {
    id: 315,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Seorang rekan yang biasanya ramah mendadak berubah sangat tertutup, menolak hadir di acara lintas agama kantor, dan sempat berucap bahwa bekerja sebagai ASN di sistem pemerintahan sekarang tidak sesuai keyakinannya. Apa tindakan paling tepat Anda?',
    options: {
      A: 'Mengucilkannya dari obrolan dan kegiatan kantor supaya pandangannya yang mulai keras tidak menular ke pegawai lain.',
      B: 'Membiarkannya saja tanpa komentar karena urusan keyakinan pribadi tidak perlu dicampuri selama berkas kerjanya tetap beres.',
      C: 'Dekati baik-baik untuk tabayyun dan dialog sejuk soal pengabdian ASN, lalu koordinasikan ke atasan atau tim pembinaan.',
      D: 'Langsung menegur dan menuduhnya secara terbuka di grup WhatsApp kantor bahwa ia sudah terpapar paham radikal.',
      E: 'Melaporkannya langsung lewat unggahan media sosial supaya viral dan pimpinan instansi segera menjatuhkan pemecatan.'
    },
    answer: 'C',
    scores: { A: 3, B: 2, C: 5, D: 4, E: 1 },
    explanation:
      'Pilihan C mengutamakan deteksi dini yang tenang lewat tabayyun sambil melapor ke jalur pembinaan resmi. Pilihan D peduli bahaya intoleransi, tetapi langsung melabelinya di grup kantor malah bisa membuatnya makin tertutup dan defensif.',
    tip: 'Jika rekan menunjukkan tanda menolak sistem negara, jangan diam dan jangan main hakim sendiri di grup. Lakukan tabayyun yang sejuk lalu koordinasikan ke jalur pembinaan.'
  },
  {
    id: 316,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Di grup alumni sekolah Anda beredar video potongan yang menarasikan rumah ibadah salah satu agama diserang kelompok lain, lengkap dengan ajakan membalas secara fisik. Beberapa anggota grup mulai emosi dan hendak meneruskannya ke grup lain. Langkah cepat apa yang Anda ambil?',
    options: {
      A: 'Ikut meneruskan video tersebut ke grup lain dengan embel-embel kalimat "semoga kabar ini tidak benar" agar cepat dicek orang.',
      B: 'Cek fakta ke sumber resmi seperti kepolisian atau media tepercaya, kirim klarifikasi yang menenangkan, dan imbau grup menahan diri.',
      C: 'Menghapus video tersebut dari galeri ponsel Anda lalu membisukan notifikasi grup alumni tanpa menulis tanggapan apa pun.',
      D: 'Memarahi anggota yang mengirim video dengan kalimat kasar di grup lalu mendesak admin segera mengeluarkannya.',
      E: 'Langsung keluar dari grup alumni saat itu juga supaya ponsel Anda bebas dari berita provokatif dan perdebatan.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 4, D: 2, E: 3 },
    explanation:
      'Pilihan B aktif memutus penyebaran hoaks SARA dengan fakta dari sumber resmi dan bahasa yang meredam emosi. Pilihan C tidak ikut menyebarkan hoaks, tetapi diam ketika anggota grup lain hampir terprovokasi.',
    tip: 'Menghadapi hoaks bernuansa SARA di grup chat, verifikasi dulu ke sumber resmi lalu bantu luruskan dengan bahasa yang menenangkan.'
  },
  {
    id: 317,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Saat upacara peringatan Hari Lahir Pancasila di kantor, Anda melihat seorang pegawai baru sengaja diam ketika lagu Indonesia Raya dinyanyikan, lalu mencoret-coret buku pembinaan Pancasila di mejanya sambil bergumam merendahkan dasar negara. Bagaimana sikap Anda?',
    options: {
      A: 'Membiarkannya saja karena bisa jadi hari itu ia sedang punya masalah keluarga yang membuat suasana hatinya buruk.',
      B: 'Merekam perilakunya diam-diam memakai ponsel lalu menyebarkannya ke media sosial agar segera jadi sorotan publik.',
      C: 'Langsung memarahinya dengan suara keras di area upacara sampai mengundang perhatian seluruh pegawai yang hadir.',
      D: 'Mengingatkannya singkat begitu upacara selesai di lorong kantor tanpa perlu menyampaikan kejadian itu ke pembina kepegawaian.',
      E: 'Ajak bicara empat mata untuk mendengar alasannya dan meluruskan komitmen ASN pada Pancasila, lalu laporkan ke atasan pembina.'
    },
    answer: 'E',
    scores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
    explanation:
      'Opsi E memadukan klarifikasi tenang secara pribadi dengan pelaporan ke pembina kepegawaian, karena merendahkan dasar negara menyangkut kesetiaan dasar ASN. Opsi D sudah menegur, tetapi belum memastikan ada pembinaan resmi dari instansi.',
    tip: 'Bila sesama ASN terang-terangan merendahkan Pancasila atau simbol negara, klarifikasi tenang secara pribadi lalu laporkan ke atasan pembina kepegawaian.'
  },
  {
    id: 318,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Sekelompok warga di perumahan Anda memprotes rencana renovasi rumah ibadah agama minoritas yang padahal sudah mengantongi izin resmi sesuai aturan. Pertemuan warga mulai memanas. Sebagai ASN yang ikut hadir di forum, apa peran Anda?',
    options: {
      A: 'Ikut mendukung penolakan warga mayoritas supaya hubungan Anda dengan tetangga sekitar tetap terasa nyaman.',
      B: 'Memilih pamit pulang lebih awal dari balai pertemuan sebelum giliran warga dimintai pendapat satu per satu.',
      C: 'Ingatkan tenang soal hak beribadah di konstitusi dan izin resminya, lalu dorong dialog bersama FKUB dan aparat setempat.',
      D: 'Meminta panitia renovasi tetap jalan terus besok pagi tanpa perlu repot mengajak dialog warga yang masih keberatan.',
      E: 'Mengusulkan izin resmi yang sudah terbit dari pemerintah daerah dibatalkan dulu sementara demi suasana lingkungan yang tenang.'
    },
    answer: 'C',
    scores: { A: 1, B: 3, C: 5, D: 4, E: 2 },
    explanation:
      'Pilihan C menjaga hak konstitusional warga yang sudah berizin resmi sambil meredakan ketegangan lewat dialog bersama FKUB dan aparat setempat. Pilihan D membela hak hukum, tetapi mengabaikan komunikasi sehingga rawan memicu gesekan.',
    tip: 'Menengahi penolakan rumah ibadah yang sudah mengantongi izin resmi perlu keteguhan pada aturan konstitusi disertai dialog bersama FKUB dan aparat.'
  },
  {
    id: 319,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Anda masuk panitia pengajian rutin di kantor. Seorang rekan mengusulkan penceramah yang sangat terkenal di media sosial, tetapi setelah ditelusuri ia beberapa kali merendahkan agama lain dan mempertentangkan agama dengan Pancasila. Sikap mana yang paling tepat?',
    options: {
      A: 'Tetap mengundangnya karena nama besarnya pasti membuat aula kantor penuh dan acara terlihat meriah.',
      B: 'Diam saja saat rapat panitia supaya rekan lain tidak menganggap Anda kurang religius atau terlalu banyak protes.',
      C: 'Langsung membatalkan seluruh rangkaian acara kerohanian di kantor secara sepihak tanpa berdiskusi lagi dengan panitia.',
      D: 'Paparkan hasil penelusuran di rapat panitia dengan sopan, lalu usulkan penceramah yang kompeten, moderat, dan cinta NKRI.',
      E: 'Tetap mengundangnya dengan syarat panitia melarang ia menyinggung topik kebangsaan selama sesi ceramah berlangsung.'
    },
    answer: 'D',
    scores: { A: 1, B: 2, C: 3, D: 5, E: 4 },
    explanation:
      'Langkah D menjaga kegiatan kerohanian tetap jalan dengan narasumber moderat berdasarkan rekam jejak yang jelas. Pilihan E mencoba membatasi tema ceramah, tetapi tetap terlalu berisiko memberi panggung resmi instansi kepada figur yang intoleran.',
    tip: 'Kurasi narasumber acara kerohanian di kantor pemerintah harus melihat rekam jejaknya: pilih yang kompeten, moderat, dan sejalan dengan Pancasila.'
  },
  {
    id: 320,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Seorang warga yang sedang mengurus berkas di kantor Anda tiba-tiba menempelkan stiker slogan ormas terlarang yang bertentangan dengan Pancasila di papan pengumuman ruang tunggu. Tindakan mana yang paling pas?',
    options: {
      A: 'Ingatkan tenang bahwa ruang kantor harus bebas atribut ormas terlarang, lepas stiker bareng petugas keamanan, lalu lapor atasan.',
      B: 'Membiarkan stiker itu tetap menempel di pojok papan pengumuman selama tidak menutupi kertas jadwal layanan loket.',
      C: 'Menangkap dan menahan warga tersebut secara paksa di ruang pelayanan dibantu beberapa pengunjung lain sampai polisi tiba.',
      D: 'Menunggu warga tersebut selesai mengurus berkas dan pulang dulu, baru melepas stikernya diam-diam tanpa melapor ke atasan.',
      E: 'Berdebat sengit dengan warga tersebut di tengah ruang tunggu hingga suasana riuh dan antrean loket ikut terhenti.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 2, D: 4, E: 3 },
    explanation:
      'Pilihan A menertibkan atribut ormas terlarang dengan tenang bersama satuan pengamanan tanpa main hakim sendiri, lalu melaporkannya ke atasan. Pilihan D membersihkan stiker, tetapi melewatkan edukasi dan catatan deteksi dini.',
    tip: 'Jika ada atribut ormas terlarang dipasang di ruang layanan publik, tertibkan dengan tenang bersama petugas keamanan lalu buat laporan ke atasan.'
  },
  {
    id: 321,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Seorang remaja tetangga Anda bercerita baru diajak masuk grup chat rahasia di internet yang mengajarkan bahwa berbuat baik ke tetangga beda agama itu dilarang dan sistem negara harus diganti. Sebagai ASN yang dipercaya keluarganya, apa langkah Anda?',
    options: {
      A: 'Memarahinya habis-habisan saat itu juga dan memaksanya langsung menghapus seluruh akun media sosial dari ponselnya.',
      B: 'Menganggap ceritanya sekadar fase pencarian jati diri anak muda yang lama-lama akan hilang sendiri seiring bertambah usia.',
      C: 'Dengarkan tanpa menghakimi, beri pemahaman moderat yang ramah, ajak orang tuanya berdialog, lalu laporkan indikasi perekrutan itu ke pihak berwenang.',
      D: 'Menceritakan pengakuan remaja tersebut kepada tetangga sekitar supaya semua orang di lingkungan waspada dan menjauhinya.',
      E: 'Cukup menasihatinya singkat agar segera keluar dari grup chat itu tanpa perlu memberi tahu orang tuanya maupun pihak berwenang.'
    },
    answer: 'C',
    scores: { A: 2, B: 1, C: 5, D: 3, E: 4 },
    explanation:
      'Opsi C melindungi remaja itu lewat pendekatan hangat bersama orang tuanya sekaligus memutus jaringan perekrut dengan melapor ke pihak berwenang. Opsi E memang menyuruhnya keluar grup, tetapi membiarkan perekrut terus mencari korban lain.',
    tip: 'Saat remaja mulai didekati grup ekstrem di internet, dengarkan tanpa memarahi, libatkan orang tuanya, dan laporkan jaringan perekrutnya ke pihak berwenang.'
  },
  {
    id: 322,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Di forum diskusi daring pegawai, seorang peserta menyebarkan pandangan bahwa tradisi lokal dan kesenian Nusantara bertentangan dengan zaman modern sehingga negara tidak perlu melestarikannya. Bagaimana respons Anda?',
    options: {
      A: 'Tanggapi santun dengan fakta bahwa budaya lokal adalah jati diri bangsa yang mempererat persatuan dalam Bhinneka Tunggal Ika.',
      B: 'Menyerang latar belakang pribadi peserta tersebut di forum supaya ia malu dan berhenti menuliskan komentar serupa.',
      C: 'Langsung meminta admin forum menghapus akun peserta tersebut tanpa perlu memberikan penjelasan atau jawaban penyeimbang.',
      D: 'Menyetujui sebagian pendapatnya saja di kolom komentar supaya diskusi di grup forum tidak berlarut-larut.',
      E: 'Membiarkan pendapat keras itu lewat begitu saja tanpa memberi tanggapan penyeimbang karena malas berdebat daring.'
    },
    answer: 'A',
    scores: { A: 5, B: 1, C: 3, D: 2, E: 4 },
    explanation:
      'Pilihan A menghadirkan pandangan penyeimbang yang tenang dan ramah terhadap budaya lokal sebagai salah satu ciri moderasi beragama dan kebangsaan. Pilihan E menghindari debat, tetapi membiarkan narasi yang menolak tradisi bangsa tanpa sanggahan sehat.',
    tip: 'Ingat empat ciri moderasi di Indonesia: komitmen kebangsaan, toleransi, anti kekerasan, dan menghargai budaya lokal.'
  },
  {
    id: 323,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Atasan meminta Anda memeriksa koleksi buku di pojok baca ruang tunggu kantor. Di sana Anda menemukan tiga buku sumbangan tanpa nama yang diam-diam berisi kebencian terhadap golongan tertentu dan meragukan sahnya NKRI. Apa tindakan Anda?',
    options: {
      A: 'Membiarkannya tetap terpajang di rak karena warga yang datang sudah dewasa dan dianggap bisa menyaring bacaannya sendiri.',
      B: 'Mengambil lalu membakar ketiga buku itu di halaman belakang kantor diam-diam tanpa melapor ke siapa pun.',
      C: 'Membawanya pulang dan menyimpannya di rak rumah pribadi Anda supaya tidak terbaca oleh pengunjung kantor.',
      D: 'Tarik buku itu sementara dari rak, catat temuannya, lapor ke atasan, lalu terapkan pemeriksaan untuk setiap buku sumbangan baru.',
      E: 'Menempelkan stiker peringatan di sampul depannya lalu tetap membiarkan buku-buku tersebut dipajang di ruang tunggu.'
    },
    answer: 'D',
    scores: { A: 1, B: 3, C: 2, D: 5, E: 4 },
    explanation:
      'Pilihan D langsung menghentikan peredaran bacaan intoleran di ruang publik lewat jalur resmi, sekaligus menutup celah ke depan dengan aturan kurasi buku sumbangan. Pilihan B bertindak sendiri tanpa laporan maupun pembenahan aturan.',
    tip: 'Jika menemukan buku atau materi intoleran di fasilitas kantor, segera amankan, lapor atasan, dan pasang aturan kurasi untuk sumbangan berikutnya.'
  },
  {
    id: 324,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Seusai berita aksi terorisme di kota lain, beberapa rekan di kantor mulai menatap curiga kepada seorang pegawai yang berpenampilan religius tertentu, padahal selama ini ia ramah dan tidak pernah bertindak menyimpang. Sikap mana yang paling tepat?',
    options: {
      A: 'Ikut menjaga jarak dari pegawai tersebut sementara waktu demi rasa aman pribadi sampai suasana berita mereda.',
      B: 'Ingatkan rekan dengan tenang agar tidak menghakimi orang dari penampilan atau agamanya; penilaian harus berdasar fakta perilaku.',
      C: 'Menyarankan pegawai yang dicurigai itu mengubah gaya pakaiannya dulu supaya teman-teman di kantor merasa lebih tenang.',
      D: 'Memilih diam saja di luar obrolan mereka karena takut nanti Anda malah dituduh ikut membela kelompok tertentu.',
      E: 'Melaporkan kecurigaan teman-teman sekantor tersebut ke aparat keamanan meski belum ada satu pun bukti penyimpangan.'
    },
    answer: 'B',
    scores: { A: 2, B: 5, C: 1, D: 4, E: 3 },
    explanation:
      'Pilihan B meluruskan prasangka secara adil: kewaspadaan terhadap radikalisme berdasar fakta perilaku dan ajakan kekerasan, lepas dari gaya berpakaian atau agama seseorang. Pilihan D tidak ikut mencurigai, tetapi membiarkan stigma terus berkembang di kantor.',
    tip: 'Waspada radikalisme selalu melihat fakta perilaku dan paham kekerasannya, jangan pernah mencurigai rekan hanya karena penampilan keagamaan.'
  },
  {
    id: 325,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Seorang kenalan lama mengajak Anda bergabung di grup daring tertutup bernama "kajian kebangkitan". Dari undangannya terlihat jelas kelompok itu melarang anggotanya tunduk pada hukum Indonesia dan mewajibkan taat mutlak ke pemimpin grup. Bagaimana sikap Anda?',
    options: {
      A: 'Masuk bergabung sebentar untuk mengintip siapa saja pegawai negeri lain yang ternyata sudah ikut di dalam grup tersebut.',
      B: 'Mengabaikan pesan undangannya begitu saja tanpa membalas atau memberi tahu kenalan Anda bahaya kelompok tersebut.',
      C: 'Meneruskan tautan undangan grup itu ke grup WhatsApp kantor sambil bercanda bahwa ada kelompok aneh yang mengajak bergabung.',
      D: 'Langsung memblokir kontaknya sambil mengirim pesan makian karena kesal ia ikut perkumpulan yang menyimpang.',
      E: 'Tolak tegas dengan sopan, sampaikan komitmen Anda pada NKRI dan hukum negara, ajak ia berpikir kritis, lalu lapor ke kanal resmi.'
    },
    answer: 'E',
    scores: { A: 2, B: 4, C: 1, D: 3, E: 5 },
    explanation:
      'Opsi E menunjukkan pendirian teguh pada hukum negara, berusaha menyadarkan kenalan secara santun, dan melaporkan indikasi penyebaran paham anti-NKRI lewat kanal resmi. Opsi B aman untuk diri sendiri, tetapi membiarkan kenalan dan orang lain tetap terjerumus.',
    tip: 'Diajak bergabung ke kelompok yang menolak hukum negara? Tolak tegas secara santun, ajak kenalan Anda berpikir kritis, lalu laporkan ke kanal resmi.'
  },
  {
    id: 326,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Di desa binaan Anda beredar selebaran gelap yang menuduh program vaksinasi dan bantuan pendidikan pemerintah bertujuan merusak akidah warga, sehingga banyak penduduk menolak layanan. Sebagai ASN pembina wilayah, langkah mana yang paling tepat?',
    options: {
      A: 'Membiarkan warga yang menolak begitu saja karena manfaat vaksinasi dan bantuan pendidikan toh kembali ke diri mereka sendiri.',
      B: 'Menarik seluruh program pemerintah dari desa tersebut sebagai pelajaran sosial agar warga merasakan sendiri akibatnya.',
      C: 'Memaksa warga tetap ikut program dengan ancaman akan mencabut seluruh bantuan sosial bagi keluarga yang menolak.',
      D: 'Gandeng tokoh agama moderat, tokoh warga, dan aparat untuk meluruskan isu lewat dialog terbuka, sambil menelusuri sumber selebaran lewat jalur resmi.',
      E: 'Mencetak lalu menyebarkan selebaran tandingan secara diam-diam di teras rumah warga pada malam hari.'
    },
    answer: 'D',
    scores: { A: 1, B: 2, C: 3, D: 5, E: 4 },
    explanation:
      'Pilihan D memulihkan kepercayaan masyarakat dengan menggandeng tokoh yang mereka hormati lewat dialog terbuka, sembari menyerahkan penelusuran penyebar selebaran ke jalur resmi. Pilihan E berupaya meluruskan, tetapi cara diam-diam tidak membangun dialog.',
    tip: 'Melawan selebaran gelap anti-pemerintah di desa paling efektif bersama tokoh agama dan tokoh masyarakat lewat dialog terbuka, bukan ancaman.'
  },
  {
    id: 327,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Rekan satu tim Anda rajin membuat status media sosial pribadi yang menyalahkan kelompok agama lain atas tiap masalah ekonomi negara dan menyukai komentar kebencian, padahal profil akunnya jelas mencantumkan nama instansi kalian. Apa yang Anda lakukan?',
    options: {
      A: 'Berhenti mengikuti (unfollow) akun media sosialnya saja supaya linimasa Anda tenang dan tidak lagi melihat unggahannya.',
      B: 'Membalas langsung statusnya di kolom komentar terbuka dan mengajaknya berdebat panjang di depan semua pengikutnya.',
      C: 'Mengambil tangkapan layar semua statusnya lalu mengirimkannya ke akun gosip publik agar ramai dibahas warganet.',
      D: 'Membiarkannya saja karena ia menulis unggahan tersebut lewat akun pribadi dan di luar jam dinas kantor.',
      E: 'Ingatkan pribadi dengan sopan soal etika bermedia sosial ASN dan bahaya ujaran kebencian; bila tetap berlanjut, laporkan ke atasan.'
    },
    answer: 'E',
    scores: { A: 4, B: 3, C: 1, D: 2, E: 5 },
    explanation:
      'Pilihan E menempuh langkah pembinaan berjenjang: ingatkan empat mata lebih dulu soal kode etik ASN di ruang digital, lalu sampaikan ke atasan bila tidak berhenti. Pilihan A menenangkan diri sendiri, tetapi membiarkan ujaran kebencian terus mencoreng nama instansi.',
    tip: 'Etika ASN tetap melekat di media sosial pribadi. Bila rekan menebar ujaran kebencian, tegur pribadi dulu lalu naikkan ke atasan jika tetap berulang.'
  },
  {
    id: 328,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Saat Anda menjadi panitia HUT Kemerdekaan RI di lingkungan RT, sekelompok warga baru menolak memasang bendera Merah Putih di depan rumah mereka dan mengajak tetangga satu blok ikut menolak. Penanganan mana yang paling tepat?',
    options: {
      A: 'Mengajak warga blok lain mendatangi rumah mereka ramai-ramai lalu memasangkan bendera Merah Putih di pagar secara paksa.',
      B: 'Datangi mereka kekeluargaan bareng pengurus RT/RW untuk tabayyun dan edukasi sejuk, lalu lapor kelurahan jika ada indikasi anti-NKRI.',
      C: 'Membiarkannya saja tanpa ditanyakan asalkan mereka tetap rajin membayar iuran keamanan dan kebersihan RT tiap bulan.',
      D: 'Langsung mengeluarkan nomor mereka dari grup informasi warga RT sebagai bentuk sanksi sosial dari lingkungan.',
      E: 'Menghubungi media lokal supaya wartawan datang menyorot rumah mereka di berita dan membuat mereka merasa malu.'
    },
    answer: 'B',
    scores: { A: 1, B: 5, C: 3, D: 4, E: 2 },
    explanation:
      'Opsi B menghindari aksi main hakim sendiri maupun sikap abai dengan memadukan tabayyun kekeluargaan bareng RT/RW dan pelaporan berjenjang ke kelurahan bila memang anti-NKRI. Opsi D memberi sanksi grup yang justru membuat mereka makin terisolasi.',
    tip: 'Menghadapi warga yang menolak memasang bendera Merah Putih, hindari pemaksaan ramai-ramai. Ajak pengurus RT/RW tabayyun dulu, lalu lapor pembina wilayah bila mengarah anti-NKRI.'
  },
  {
    id: 329,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Kantor Anda menerima keluhan warga soal modul pelatihan pemuda buatan salah satu mitra eksternal karena memuat kutipan tokoh ekstrem yang membenarkan kekerasan demi perubahan sosial. Sebagai penanggung jawab kerja sama, apa langkah Anda?',
    options: {
      A: 'Tetap melanjutkan pembagian modul apa adanya karena biaya cetaknya sudah telanjur dibayar lunas dari anggaran kegiatan.',
      B: 'Membiarkan satu paragraf kutipan itu lewat saja dengan alasan sebagian besar isi modul lainnya masih sangat bagus.',
      C: 'Hentikan dulu distribusi modulnya, klarifikasi ke mitra, revisi isi agar sesuai Pancasila, lalu evaluasi kerja sama bareng pimpinan.',
      D: 'Meminta para peserta pelatihan merobek sendiri halaman yang bermasalah tersebut di awal sesi saat acara sudah berlangsung.',
      E: 'Menyalahkan pihak percetakan di depan pimpinan supaya tim penanggung jawab kerja sama terhindar dari teguran.'
    },
    answer: 'C',
    scores: { A: 1, B: 2, C: 5, D: 4, E: 3 },
    explanation:
      'Pilihan C segera menahan peredaran materi yang membenarkan kekerasan, membereskan revisi bersama mitra, dan mengevaluasi kelayakan kerja sama dengan pimpinan. Pilihan D mencoba menghilangkan halamannya, tetapi terkesan asal-asalan tanpa evaluasi mitra.',
    tip: 'Kalau konten ekstrem lolos masuk ke materi acara kantor, langsung hentikan distribusi, revisi isinya, dan evaluasi kemitraan bersama pimpinan.'
  },
  {
    id: 330,
    section: 'TKP',
    subtopic: 'Anti Radikalisme',
    question:
      'Sebagai ASN baru yang tinggal di lingkungan warga beragam, Anda ingin ikut memperkuat ketahanan lingkungan dari paham intoleran dan radikalisme tanpa terkesan menggurui tetangga. Langkah mana yang paling mengena?',
    options: {
      A: 'Berbaur aktif di kegiatan warga, gagas ruang silaturahmi dan obrolan kebangsaan bersama tokoh serta pemuda, dan beri teladan sikap moderat.',
      B: 'Rutin membagikan selebaran berisi daftar ancaman hukuman pidana terorisme ke kotak surat tiap rumah warga setiap awal bulan.',
      C: 'Memilih bergaul hanya dengan sesama keluarga ASN di kompleks perumahan supaya pandangan dan sikap Anda tetap terjaga.',
      D: 'Memasang spanduk besar bertuliskan larangan radikalisme di pagar rumah Anda sendiri tanpa pernah ikut rapat atau kerja bakti warga.',
      E: 'Mengamati gerak-gerik setiap warga baru secara diam-diam dari rumah dan langsung mencurigai seluruh kegiatan mereka.'
    },
    answer: 'A',
    scores: { A: 5, B: 3, C: 2, D: 4, E: 1 },
    explanation:
      'Pilihan A membangun kedekatan nyata lewat keteladanan sikap moderat, silaturahmi lintas warga, dan obrolan bersama tokoh serta pemuda. Pilihan D menyampaikan pesan anti-radikalisme, tetapi hanya sebatas spanduk tanpa ikut menyatu dengan warga.',
    tip: 'Cara terbaik mencegah paham intoleran di lingkungan tempat tinggal adalah lewat contoh sehari-hari, silaturahmi lintas warga, dan melibatkan tokoh serta pemuda.'
  }
];
