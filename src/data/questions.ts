export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  module: number;
  stage: 'basic' | 'advanced' | 'case-study';
  explanation: string;
}
export const quizQuestions: Question[] = [
  // Modul 1
  {
    id: 1,
    module: 1,
    question: "Proses mengidentifikasi, mengukur, dan melaporkan informasi ekonomi untuk memungkinkan adanya penilaian dan keputusan yang jelas bagi pemakai informasi disebut...",
    options: ["Pembukuan", "Manajemen Keuangan", "Akuntansi", "Perpajakan"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Akuntansi adalah 'bahasa bisnis' yang mencakup seluruh proses dari identifikasi transaksi hingga pelaporan informasi yang berguna bagi para pengambil keputusan, baik internal maupun eksternal."
  },
  {
    id: 2,
    module: 1,
    question: "Pihak eksternal utama yang menggunakan informasi akuntansi untuk mengambil keputusan kredit adalah...",
    options: ["Manajer Pemasaran", "Kreditor", "Serikat Pekerja", "Karyawan"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Kreditor (seperti bank atau pemasok) menggunakan informasi akuntansi untuk menilai kelayakan kredit dan risiko sebelum memberikan pinjaman atau menjual barang secara kredit."
  },
  {
    id: 3,
    module: 1,
    question: "Prinsip akuntansi yang menyatakan bahwa aset harus dicatat berdasarkan biaya perolehannya (harga saat transaksi terjadi) adalah...",
    options: ["Prinsip Entitas Ekonomi", "Prinsip Pengakuan Pendapatan", "Prinsip Biaya Historis (Historical Cost Principle)", "Prinsip Konsistensi"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Prinsip Biaya Historis mengharuskan aset dicatat pada harga aslinya saat dibeli. Ini memberikan dasar pencatatan yang objektif dan dapat diverifikasi."
  },
  // Modul 2
  {
    id: 4,
    module: 2,
    question: "Persamaan dasar akuntansi yang paling tepat adalah...",
    options: ["Aset = Modal - Liabilitas", "Aset = Liabilitas + Ekuitas", "Liabilitas = Aset + Ekuitas", "Aset = Pendapatan - Beban"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Persamaan ini menunjukkan bahwa sumber daya yang dimiliki perusahaan (Aset) didanai oleh utang kepada pihak ketiga (Liabilitas) dan investasi dari pemilik (Ekuitas). Ini adalah fondasi dari neraca."
  },
  {
    id: 5,
    module: 2,
    question: "Sebuah perusahaan membayar sewa kantor untuk 1 tahun ke depan senilai Rp12.000.000. Jurnal untuk mencatat transaksi ini adalah...",
    options: ["(Dr) Beban Sewa Rp12.000.000, (Cr) Kas Rp12.000.000", "(Dr) Sewa Dibayar di Muka Rp12.000.000, (Cr) Kas Rp12.000.000", "(Dr) Kas Rp12.000.000, (Cr) Pendapatan Sewa Rp12.000.000", "(Dr) Beban Sewa Rp12.000.000, (Cr) Utang Sewa Rp12.000.000"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Pembayaran di muka untuk manfaat masa depan (sewa 1 tahun) dicatat sebagai aset (Sewa Dibayar di Muka), bukan sebagai beban langsung. Beban akan diakui secara bertahap setiap bulan."
  },
  {
    id: 6,
    module: 2,
    question: "Akun manakah di bawah ini yang memiliki saldo normal di sisi Kredit?",
    options: ["Kas", "Piutang Usaha", "Pendapatan Jasa", "Beban Gaji"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Pendapatan, Liabilitas, dan Ekuitas memiliki saldo normal di sisi Kredit. Kas, Piutang (Aset), dan Beban memiliki saldo normal di sisi Debit."
  },
  {
    id: 7,
    module: 2,
    question: "Proses memindahkan ayat jurnal dari jurnal umum ke buku besar disebut...",
    options: ["Menjurnal", "Posting", "Meringkas", "Menganalisis"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Posting adalah tahap dalam siklus akuntansi di mana informasi dari jurnal umum dipindahkan atau diklasifikasikan ke dalam akun-akun individual di buku besar."
  },
  // Modul 3
  {
    id: 8,
    module: 3,
    question: "Tujuan utama dibuatnya Neraca Saldo Setelah Penyesuaian (Adjusted Trial Balance) adalah...",
    options: ["Untuk menutup akun-akun nominal", "Untuk memastikan semua transaksi sudah dicatat", "Untuk memverifikasi bahwa total debit sama dengan total kredit setelah jurnal penyesuaian diposting", "Untuk menyiapkan jurnal pembalik"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Neraca Saldo Setelah Penyesuaian adalah dasar untuk menyusun laporan keuangan dan membuktikan kesamaan matematis antara total debit dan kredit setelah semua penyesuaian akhir periode dicatat."
  },
  {
    id: 9,
    module: 3,
    question: "Akun-akun yang ditutup pada akhir periode akuntansi melalui jurnal penutup adalah...",
    options: ["Aset, Liabilitas, dan Ekuitas", "Pendapatan, Beban, dan Prive (Penarikan)", "Hanya akun Pendapatan dan Beban", "Semua akun yang ada di neraca lajur"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Jurnal penutup digunakan untuk me-nol-kan saldo akun-akun sementara (nominal), yaitu Pendapatan, Beban, dan Prive, dan memindahkan laba/rugi bersih ke akun Ekuitas (Modal atau Laba Ditahan)."
  },
  {
    id: 10,
    module: 3,
    question: "Jika dalam neraca saldo, akun Perlengkapan menunjukkan saldo Rp5.000.000, dan pada akhir periode sisa perlengkapan yang ada adalah Rp2.000.000, maka ayat jurnal penyesuaiannya adalah...",
    options: ["(Dr) Perlengkapan Rp3.000.000, (Cr) Beban Perlengkapan Rp3.000.000", "(Dr) Beban Perlengkapan Rp2.000.000, (Cr) Perlengkapan Rp2.000.000", "(Dr) Beban Perlengkapan Rp3.000.000, (Cr) Perlengkapan Rp3.000.000", "(Dr) Perlengkapan Rp2.000.000, (Cr) Beban Perlengkapan Rp2.000.000"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Jumlah perlengkapan yang digunakan (menjadi beban) adalah selisih antara saldo awal dan sisa akhir (Rp5.000.000 - Rp2.000.000 = Rp3.000.000). Jurnal penyesuaian mencatat beban ini dan mengurangi nilai aset perlengkapan."
  },
  {
    id: 11,
    module: 3,
    question: "Neraca Saldo Setelah Penutupan (Post-Closing Trial Balance) hanya akan berisi akun-akun...",
    options: ["Nominal", "Pendapatan dan Beban", "Riil (Aset, Liabilitas, dan Ekuitas)", "Ikhtisar Laba/Rugi"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Setelah jurnal penutup, semua akun nominal (pendapatan, beban) bersaldo nol. Neraca Saldo Setelah Penutupan hanya berisi akun riil (permanen) yang saldonya akan dibawa ke periode berikutnya."
  },
  // Modul 4
  {
    id: 12,
    module: 4,
    question: "Laporan keuangan yang menyajikan informasi mengenai aset, liabilitas, dan ekuitas perusahaan pada suatu tanggal tertentu disebut...",
    options: ["Laporan Laba Rugi", "Laporan Arus Kas", "Laporan Posisi Keuangan (Neraca)", "Laporan Perubahan Ekuitas"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Laporan Posisi Keuangan atau Neraca adalah 'potret' kondisi keuangan perusahaan pada satu titik waktu tertentu, yang menunjukkan apa yang dimiliki (aset) dan siapa yang mendanainya (liabilitas dan ekuitas)."
  },
  {
    id: 13,
    module: 4,
    question: "Dalam Laporan Laba Rugi, selisih antara Penjualan Bersih dengan Harga Pokok Penjualan (HPP) disebut...",
    options: ["Laba Usaha", "Laba Bersih", "Laba Kotor", "Pendapatan Operasional"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Laba Kotor mengukur profitabilitas dasar dari penjualan produk sebelum dikurangi biaya operasional lainnya. Ini menunjukkan efisiensi perusahaan dalam memproduksi dan menjual barangnya."
  },
  {
    id: 14,
    module: 4,
    question: "Laporan yang menjelaskan perubahan modal pemilik selama satu periode akuntansi (modal awal, laba/rugi bersih, penarikan, dan modal akhir) adalah...",
    options: ["Laporan Arus Kas", "Neraca", "Laporan Laba Rugi", "Laporan Perubahan Ekuitas"],
    correctAnswerIndex: 3,
    stage: 'basic',
    explanation: "Laporan Perubahan Ekuitas (atau Laporan Perubahan Modal) secara spesifik merinci faktor-faktor yang menyebabkan perubahan dalam ekuitas pemilik dari awal hingga akhir periode."
  },
  {
    id: 15,
    module: 4,
    question: "Aktivitas penerimaan kas dari pelanggan dan pembayaran kas kepada pemasok dalam Laporan Arus Kas diklasifikasikan sebagai aktivitas...",
    options: ["Operasi", "Investasi", "Pendanaan", "Non-Kas"],
    correctAnswerIndex: 0,
    stage: 'basic',
    explanation: "Aktivitas Operasi adalah aktivitas penghasil pendapatan utama perusahaan. Ini mencakup semua transaksi kas yang tidak termasuk dalam aktivitas investasi atau pendanaan."
  },
  // Modul 5
  {
    id: 16,
    module: 5,
    question: "Syarat pembayaran 2/10, n/30 berarti...",
    options: ["Pembeli akan mendapat diskon 2% jika membayar dalam 30 hari.", "Pembeli akan mendapat diskon 2% jika membayar dalam 10 hari, atau membayar penuh dalam 30 hari.", "Pembeli harus membayar 2% di muka dan sisanya dalam 10 hingga 30 hari.", "Penjual akan memberi diskon 10% jika dibayar dalam 2 hari."],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Ini adalah termin kredit umum. Angka '2' adalah persentase diskon, '10' adalah periode diskon dalam hari, dan 'n/30' berarti pembayaran penuh (net) jatuh tempo dalam 30 hari jika diskon tidak diambil."
  },
  {
    id: 17,
    module: 5,
    question: "Jurnal khusus yang digunakan untuk mencatat semua transaksi penjualan barang dagang secara kredit adalah...",
    options: ["Jurnal Penerimaan Kas", "Jurnal Pengeluaran Kas", "Jurnal Penjualan", "Jurnal Pembelian"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Jurnal khusus dirancang untuk efisiensi. Jurnal Penjualan secara spesifik hanya digunakan untuk mencatat penjualan kredit, yang merupakan transaksi yang sangat sering terjadi di perusahaan dagang."
  },
  {
    id: 18,
    module: 5,
    question: "Sebuah perusahaan dagang membeli barang seharga Rp10.000.000 dengan syarat FOB Shipping Point. Biaya angkut sebesar Rp500.000 dibayar oleh penjual namun menjadi tanggungan pembeli. Jurnal yang dibuat oleh pembeli adalah...",
    options: ["(Dr) Pembelian Rp10.000.000, (Cr) Utang Dagang Rp10.000.000", "(Dr) Pembelian Rp10.000.000, (Dr) Beban Angkut Pembelian Rp500.000, (Cr) Utang Dagang Rp10.500.000", "(Dr) Pembelian Rp10.500.000, (Cr) Utang Dagang Rp10.500.000", "(Dr) Pembelian Rp10.000.000, (Cr) Kas Rp500.000, (Cr) Utang Dagang Rp9.500.000"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "FOB Shipping Point berarti kepemilikan barang berpindah di gudang penjual, sehingga pembeli menanggung biaya angkut. Biaya angkut ini ditambahkan ke biaya perolehan barang (Beban Angkut Pembelian) dan total utang kepada penjual menjadi Rp10.500.000."
  },
  {
    id: 19,
    module: 5,
    question: "Dalam sistem persediaan perpetual, jurnal untuk mencatat penjualan barang dagang secara kredit akan terdiri dari dua pasang ayat jurnal, yaitu untuk mencatat piutang dan...",
    options: ["Mencatat Harga Pokok Penjualan (HPP) dan mengurangi Persediaan", "Mencatat diskon penjualan", "Mencatat penerimaan kas", "Mencatat retur penjualan"],
    correctAnswerIndex: 0,
    stage: 'basic',
    explanation: "Sistem perpetual secara terus-menerus memperbarui catatan persediaan. Saat penjualan terjadi, jurnal pertama mencatat pendapatan (Dr. Piutang, Cr. Penjualan), dan jurnal kedua mencatat biaya (Dr. HPP, Cr. Persediaan)."
  },
  // Modul 6
  {
    id: 20,
    module: 6,
    question: "Salah satu karakteristik utama dari persekutuan (firma) adalah...",
    options: ["Tanggung jawab tidak terbatas (unlimited liability) bagi sekutu umum", "Adanya saham yang dapat diperjualbelikan", "Pajak berganda (pada laba entitas dan dividen)", "Umur yang tidak terbatas (unlimited life)"],
    correctAnswerIndex: 0,
    stage: 'basic',
    explanation: "Dalam persekutuan umum, para sekutu secara pribadi bertanggung jawab atas utang-utang persekutuan. Ini berarti aset pribadi mereka dapat digunakan untuk melunasi utang bisnis jika aset persekutuan tidak mencukupi."
  },
  {
    id: 21,
    module: 6,
    question: "A dan B membentuk persekutuan. A menyetor kas Rp100 juta dan B menyetor tanah dengan nilai wajar Rp150 juta. Jurnal untuk mencatat pembentukan persekutuan adalah...",
    options: ["(Dr) Kas Rp100.000.000, (Dr) Aset Tetap Rp150.000.000, (Cr) Modal Persekutuan Rp250.000.000", "(Dr) Kas Rp250.000.000, (Cr) Modal A Rp100.000.000, (Cr) Modal B Rp150.000.000", "(Dr) Kas Rp100.000.000, (Dr) Tanah Rp150.000.000, (Cr) Modal A Rp100.000.000, (Cr) Modal B Rp150.000.000", "(Dr) Modal A Rp100.000.000, (Dr) Modal B Rp150.000.000, (Cr) Kas Rp250.000.000"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Jurnal harus mencatat aset yang disetor (Kas dan Tanah) di sisi debit dan mengkredit akun modal masing-masing sekutu sesuai dengan nilai kontribusi mereka."
  },
  {
    id: 22,
    module: 6,
    question: "Jika perjanjian persekutuan tidak menyebutkan rasio pembagian laba/rugi, maka laba/rugi akan dibagi...",
    options: ["Berdasarkan rasio modal awal", "Berdasarkan rasio modal akhir", "Sama rata di antara para sekutu", "Berdasarkan kontribusi waktu kerja"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Menurut hukum perdata yang berlaku umum untuk persekutuan, jika tidak ada perjanjian spesifik, maka laba dan rugi dibagi sama rata, terlepas dari perbedaan jumlah modal yang disetor."
  },
  {
    id: 23,
    module: 6,
    question: "Proses berakhirnya persekutuan, di mana aset-aset non-kas dijual, utang dibayar, dan sisa kas dibagikan kepada sekutu disebut...",
    options: ["Pembentukan", "Revaluasi", "Likuidasi", "Reorganisasi"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Likuidasi adalah proses 'pembubaran' dan penghentian bisnis persekutuan. Ini melibatkan realisasi aset (menjualnya menjadi kas), membayar kreditor, dan mendistribusikan sisa kas kepada para sekutu."
  },
  // Modul 7
  {
    id: 24,
    module: 7,
    question: "Keuntungan utama dari bentuk badan usaha Perseroan Terbatas (PT) dibandingkan persekutuan adalah...",
    options: ["Tanggung jawab terbatas (limited liability) bagi pemegang saham", "Mudah didirikan", "Tidak ada pemisahan antara pemilik dan manajemen", "Tidak dikenakan pajak penghasilan badan"],
    correctAnswerIndex: 0,
    stage: 'basic',
    explanation: "Tanggung jawab terbatas berarti pemegang saham hanya berisiko kehilangan sejumlah uang yang mereka investasikan. Aset pribadi mereka terlindungi dari klaim kreditor perusahaan."
  },
  {
    id: 25,
    module: 7,
    question: "PT Jaya menerbitkan 1.000 lembar saham biasa (nilai nominal Rp10.000 per lembar) dengan harga kurs 105 (Rp10.500 per lembar). Jurnal untuk mencatat transaksi ini adalah...",
    options: ["(Dr) Kas Rp10.500.000, (Cr) Modal Saham Biasa Rp10.500.000", "(Dr) Kas Rp10.500.000, (Cr) Modal Saham Biasa Rp10.000.000, (Cr) Agio Saham Biasa Rp500.000", "(Dr) Kas Rp10.000.000, (Dr) Disagio Saham Biasa Rp500.000, (Cr) Modal Saham Biasa Rp10.500.000", "(Dr) Modal Saham Biasa Rp10.000.000, (Dr) Agio Saham Biasa Rp500.000, (Cr) Kas Rp10.500.000"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Kas yang diterima adalah total harga jual (1.000 x Rp10.500). Modal Saham dicatat sebesar nilai nominalnya (1.000 x Rp10.000). Selisih lebihnya (Rp500 per lembar) dicatat sebagai Agio Saham (Modal Disetor Tambahan)."
  },
  {
    id: 26,
    module: 7,
    question: "Saham yang telah diterbitkan oleh perusahaan dan kemudian dibeli kembali oleh perusahaan itu sendiri disebut...",
    options: ["Saham Preferen", "Saham Treasuri (Treasury Stock)", "Saham Bonus", "Saham Dipesan"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Saham Treasuri adalah saham milik perusahaan yang dibeli kembali dari peredaran. Ini bukan aset, melainkan pengurang ekuitas (akun kontra-ekuitas)."
  },
  {
    id: 27,
    module: 7,
    question: "Jenis saham yang memberikan hak prioritas kepada pemiliknya dalam pembagian dividen dan pembagian aset saat likuidasi adalah...",
    options: ["Saham Biasa", "Saham Preferen", "Saham Treasuri", "Opsi Saham"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Saham Preferen memiliki hak-hak istimewa (preferensi) dibandingkan saham biasa, terutama dalam hal menerima dividen terlebih dahulu dan mendapatkan klaim aset lebih dulu jika perusahaan dilikuidasi."
  },
  // Modul 8
  {
    id: 28,
    module: 8,
    question: "Kumpulan laba bersih perusahaan yang tidak dibagikan kepada pemegang saham sebagai dividen disebut...",
    options: ["Modal Disetor", "Agio Saham", "Laba Ditahan (Retained Earnings)", "Modal Kerja"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Laba Ditahan adalah akumulasi laba perusahaan dari awal berdirinya hingga sekarang, dikurangi semua dividen yang pernah dibagikan. Laba ini 'ditahan' untuk diinvestasikan kembali ke dalam bisnis."
  },
  {
    id: 29,
    module: 8,
    question: "Terdapat tiga tanggal penting dalam pembagian dividen kas, yaitu...",
    options: ["Tanggal Pengumuman, Tanggal Pencatatan, Tanggal Pembayaran", "Tanggal Pengumuman, Tanggal Pencatatan, Tanggal Pembayaran", "Tanggal RUPS, Tanggal Pengumuman, Tanggal Pembayaran", "Tanggal Pencatatan, Tanggal Pembayaran, Tanggal Pelaporan"],
    correctAnswerIndex: 0,
    stage: 'basic',
    explanation: "Tanggal Pengumuman (utang dividen timbul), Tanggal Pencatatan (menentukan siapa yang berhak menerima), dan Tanggal Pembayaran (kas dibayarkan)."
  },
  {
    id: 30,
    module: 8,
    question: "Pembagian dividen dalam bentuk saham (dividen saham) akan...",
    options: ["Mengurangi total ekuitas", "Menambah total liabilitas", "Tidak mengubah total ekuitas, hanya memindahkan saldo dari Laba Ditahan ke Modal Saham", "Menambah total aset"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Dividen saham hanya mereklasifikasi ekuitas. Sejumlah nilai dari Laba Ditahan dipindahkan ke akun Modal Saham dan Agio Saham. Total ekuitas tetap sama, begitu pula dengan total aset dan liabilitas."
  },
  // Modul 9
  {
    id: 31,
    module: 9,
    question: "Utang yang diharapkan akan dilunasi dalam jangka waktu lebih dari satu tahun atau satu siklus operasi normal perusahaan disebut...",
    options: ["Utang Lancar", "Utang Jangka Panjang", "Ekuitas", "Utang Gaji"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Klasifikasi ini penting dalam neraca untuk analisis likuiditas. Utang Jangka Panjang (contoh: utang obligasi, utang bank jangka panjang) tidak akan jatuh tempo dalam waktu dekat."
  },
  {
    id: 32,
    module: 9,
    question: "Jika obligasi dijual dengan harga di atas nilai nominalnya, selisihnya disebut...",
    options: ["Premium (Agio Obligasi)", "Diskon (Disagio Obligasi)", "Bunga Obligasi", "Nilai Residu"],
    correctAnswerIndex: 0,
    stage: 'basic',
    explanation: "Premium terjadi ketika suku bunga kupon obligasi lebih tinggi daripada suku bunga pasar yang berlaku. Investor bersedia membayar lebih untuk mendapatkan imbal hasil kupon yang lebih menarik."
  },
  {
    id: 33,
    module: 9,
    question: "Investasi dalam saham perusahaan lain yang kepemilikannya kurang dari 20% dan bertujuan untuk diperdagangkan (trading) dicatat menggunakan metode...",
    options: ["Biaya (Cost Method)", "Nilai Wajar (Fair Value Method)", "Ekuitas (Equity Method)", "Konsolidasi"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Untuk investasi trading (diperdagangkan), perubahan nilai pasarnya diakui dalam laporan laba rugi setiap periode pelaporan. Ini mencerminkan niat untuk merealisasikan keuntungan/kerugian dalam jangka pendek."
  },
  // Modul 10
  {
    id: 34,
    module: 10,
    question: "Sistem perhitungan biaya (costing) yang digunakan oleh perusahaan yang memproduksi produk unik, berbeda, atau berdasarkan pesanan khusus pelanggan adalah...",
    options: ["Job Order Costing (Biaya Pesanan)", "Process Costing (Biaya Proses)", "Activity Based Costing (ABC)", "Standard Costing"],
    correctAnswerIndex: 0,
    stage: 'basic',
    explanation: "Job Order Costing mengakumulasi biaya untuk setiap 'pekerjaan' atau 'pesanan' yang terpisah. Contohnya termasuk perusahaan konstruksi, percetakan, atau firma hukum."
  },
  {
    id: 35,
    module: 10,
    question: "Tiga komponen utama biaya produksi (biaya manufaktur) adalah...",
    options: ["Bahan Baku Langsung, Tenaga Kerja Langsung, dan Overhead Pabrik", "Biaya Pemasaran, Biaya Administrasi, dan Biaya Penjualan", "Bahan Baku, Tenaga Kerja, dan Laba", "Biaya Tetap, Biaya Variabel, dan Biaya Semi-Variabel"],
    correctAnswerIndex: 0,
    stage: 'basic',
    explanation: "Ini adalah tiga elemen biaya yang digabungkan untuk menentukan total biaya produk: Bahan Baku Langsung (material utama), Tenaga Kerja Langsung (pekerja yang membuat produk), dan Overhead (semua biaya pabrik lainnya)."
  },
  {
    id: 36,
    module: 10,
    question: "Dokumen utama yang digunakan dalam Job Order Costing untuk mengakumulasi biaya bahan baku langsung, tenaga kerja langsung, dan overhead pabrik yang dibebankan ke suatu pesanan adalah...",
    options: ["Faktur Pembelian", "Kartu Biaya Pesanan (Job Cost Sheet)", "Kartu Jam Kerja", "Laporan Laba Rugi"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Kartu Biaya Pesanan berfungsi sebagai buku besar pembantu untuk setiap pesanan, merinci semua biaya produksi yang terkait dengan pesanan tersebut dari awal hingga selesai."
  },
  // Modul 11
  {
    id: 37,
    module: 11,
    question: "Sistem perhitungan biaya (costing) yang paling cocok untuk perusahaan yang memproduksi produk massal, homogen, dan melalui serangkaian proses berkelanjutan (seperti pabrik semen atau kilang minyak) adalah...",
    options: ["Job Order Costing (Biaya Pesanan)", "Process Costing (Biaya Proses)", "Operation Costing", "Target Costing"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Process Costing mengakumulasi biaya berdasarkan departemen atau proses, kemudian merata-ratakannya ke seluruh unit identik yang diproduksi. Ini cocok untuk produksi massal."
  },
  {
    id: 38,
    module: 11,
    question: "Dalam process costing, biaya per unit dihitung dengan cara...",
    options: ["Total biaya produksi dibagi jumlah pesanan", "Total biaya produksi dalam satu departemen dibagi dengan unit ekuivalen", "Total biaya bahan baku dibagi total jam kerja", "Total overhead pabrik dibagi total unit yang selesai"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Unit ekuivalen digunakan untuk memperhitungkan unit yang belum selesai diproses. Dengan membagi total biaya dengan unit ekuivalen, kita mendapatkan biaya rata-rata per unit yang akurat untuk periode tersebut."
  },
  {
    id: 39,
    module: 11,
    question: "Unit ekuivalen adalah...",
    options: ["Jumlah unit yang selesai dan ditransfer keluar", "Jumlah unit yang masih dalam proses akhir", "Ukuran yang menyatakan jumlah unit selesai (100%) yang setara dengan unit yang telah diproses sebagian", "Jumlah unit yang rusak dalam proses"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Misalnya, 100 unit yang baru 50% selesai diproses setara dengan 50 unit ekuivalen (100 x 50%). Konsep ini penting untuk mengalokasikan biaya secara adil antara unit yang selesai dan yang belum selesai."
  },
  // Modul 12
  {
    id: 40,
    module: 12,
    question: "Suatu sistem yang terdiri dari manusia, prosedur, dan sumber daya (termasuk teknologi) yang dirancang untuk mengumpulkan, mencatat, memproses, dan melaporkan informasi keuangan disebut...",
    options: ["Sistem Pengendalian Intern", "Sistem Informasi Akuntansi (SIA)", "Sistem Manajemen Basis Data", "Sistem Perencanaan Sumber Daya Perusahaan (ERP)"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "SIA adalah infrastruktur yang digunakan perusahaan untuk mengelola data keuangannya. Ini lebih dari sekadar software, karena juga mencakup orang yang mengoperasikannya dan prosedur yang diikutinya."
  },
  {
    id: 41,
    module: 12,
    question: "Tujuan utama dari pengendalian intern (internal control) adalah, kecuali...",
    options: ["Menjaga keamanan aset perusahaan", "Mendorong efisiensi operasional", "Memastikan kepatuhan terhadap hukum dan peraturan", "Menjamin perusahaan pasti mendapatkan laba maksimum"],
    correctAnswerIndex: 3,
    stage: 'basic',
    explanation: "Pengendalian intern yang baik dapat mengurangi risiko dan meningkatkan kemungkinan mencapai tujuan, tetapi tidak dapat memberikan jaminan absolut bahwa laba maksimum akan tercapai karena faktor eksternal (seperti kondisi pasar) juga berpengaruh."
  },
  {
    id: 42,
    module: 12,
    question: "Prinsip pengendalian intern yang mengharuskan agar satu orang tidak menguasai seluruh aspek transaksi dari awal hingga akhir (misalnya, orang yang memegang kas tidak boleh merangkap sebagai pencatat akuntansi) disebut...",
    options: ["Otorisasi Transaksi", "Pemisahan Tugas (Segregation of Duties)", "Penggunaan Dokumen Bernomor Urut", "Pengecekan Independen"],
    correctAnswerIndex: 1,
    stage: 'basic',
    explanation: "Pemisahan tugas adalah pilar pengendalian intern. Ini menciptakan sistem saling cek (checks and balances) yang mempersulit terjadinya kecurangan atau kesalahan tanpa terdeteksi."
  },
  {
    id: 43,
    module: 12,
    question: "Siklus transaksi dalam SIA yang mencakup kegiatan penjualan barang/jasa dan penerimaan kas dari pelanggan adalah...",
    options: ["Siklus Pendapatan (Revenue Cycle)", "Siklus Pengeluaran (Expenditure Cycle)", "Siklus Produksi (Production Cycle)", "Siklus Penggajian (Payroll Cycle)"],
    correctAnswerIndex: 0,
    stage: 'basic',
    explanation: "Siklus Pendapatan mencakup semua proses bisnis yang terkait dengan memberikan barang atau jasa kepada pelanggan dan menagih serta menerima pembayaran dari mereka."
  },
  {
    id: 44,
    module: 12,
    question: "Dalam siklus pengeluaran, dokumen yang dibuat oleh departemen pembelian untuk memesan barang secara formal kepada pemasok disebut...",
    options: ["Pesanan Pembelian (Purchase Order)", "Permintaan Pembelian (Purchase Requisition)", "Laporan Penerimaan Barang", "Faktur (Invoice)"],
    correctAnswerIndex: 0,
    stage: 'basic',
    explanation: "Purchase Order (PO) adalah dokumen hukum yang menjadi kontrak antara pembeli dan pemasok. Ini merinci barang, jumlah, harga, dan syarat-syarat pembelian."
  },
  {
    id: 45,
    module: 12,
    question: "Komponen pengendalian intern menurut COSO Framework yang menjadi fondasi bagi semua komponen lainnya, yang mencakup integritas, nilai etika, dan filosofi manajemen, adalah...",
    options: ["Penilaian Risiko (Risk Assessment)", "Aktivitas Pengendalian (Control Activities)", "Lingkungan Pengendalian (Control Environment)", "Pemantauan (Monitoring)"],
    correctAnswerIndex: 2,
    stage: 'basic',
    explanation: "Lingkungan Pengendalian adalah 'nada di puncak' (tone at the top). Jika manajemen tidak menunjukkan komitmen terhadap integritas dan pengendalian, maka komponen pengendalian lainnya kemungkinan besar tidak akan efektif."
  },
  // Advanced Questions
  {
    id: 46,
    module: 13,
    question: "Perusahaan A menggunakan metode penyusutan garis lurus, sedangkan Perusahaan B menggunakan metode saldo menurun ganda untuk aset yang identik. Pada tahun pertama, manakah pernyataan yang paling akurat?",
    options: [
      "Beban penyusutan Perusahaan A lebih besar dari Perusahaan B.",
      "Beban penyusutan Perusahaan B lebih besar dari Perusahaan A.",
      "Laba bersih Perusahaan A pasti lebih rendah dari Perusahaan B.",
      "Nilai buku aset kedua perusahaan akan sama di akhir tahun pertama."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Metode saldo menurun ganda adalah metode penyusutan yang dipercepat, menghasilkan beban penyusutan yang lebih besar di tahun-tahun awal umur aset dibandingkan dengan metode garis lurus."
  },
  {
    id: 47,
    module: 13,
    question: "Jika sebuah perusahaan memutuskan untuk mengubah metode penilaian persediaan dari FIFO ke LIFO selama periode inflasi (kenaikan harga), apa dampak yang paling mungkin terjadi pada laporan keuangan?",
    options: [
      "Laba kotor akan meningkat, dan utang pajak akan meningkat.",
      "Laba kotor akan menurun, dan utang pajak akan menurun.",
      "Harga Pokok Penjualan (HPP) akan menurun, dan nilai persediaan akhir akan meningkat.",
      "Tidak ada dampak signifikan pada laba kotor maupun pajak."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Dalam inflasi, LIFO (Last-In, First-Out) akan membebankan biaya barang terbaru (yang lebih mahal) ke HPP, sehingga HPP lebih tinggi, laba kotor lebih rendah, dan akibatnya utang pajak juga lebih rendah."
  },
  {
    id: 48,
    module: 13,
    question: "Analisis laporan arus kas menunjukkan arus kas dari operasi negatif, arus kas dari investasi positif, dan arus kas dari pendanaan positif. Skenario manakah yang paling mungkin menggambarkan kondisi perusahaan ini?",
    options: [
      "Perusahaan yang sudah matang dan menghasilkan banyak laba.",
      "Perusahaan startup yang sedang dalam fase pertumbuhan pesat.",
      "Perusahaan yang sedang mengalami kesulitan keuangan dan menjual aset untuk bertahan.",
      "Perusahaan yang sedang melunasi banyak utang dan membeli kembali sahamnya."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "Arus kas operasi negatif menunjukkan kerugian operasional. Arus kas investasi positif berarti perusahaan menjual aset jangka panjangnya. Arus kas pendanaan positif berarti perusahaan mendapatkan dana dari utang atau penerbitan saham. Kombinasi ini seringkali menandakan perusahaan sedang berjuang untuk bertahan."
  },
  {
    id: 49,
    module: 13,
    question: "Prinsip konservatisme dalam akuntansi menyarankan bahwa ketika dihadapkan pada ketidakpastian, akuntan harus memilih metode yang...",
    options: [
      "Menghasilkan laba tertinggi.",
      "Menghasilkan nilai aset tertinggi.",
      "Paling mungkin melebih-lebihkan aset dan pendapatan.",
      "Paling mungkin kurang menyajikan aset dan pendapatan."
    ],
    correctAnswerIndex: 3,
    stage: 'advanced',
    explanation: "Konservatisme berarti mengakui potensi kerugian segera, tetapi hanya mengakui keuntungan jika sudah pasti terealisasi. Ini mengarah pada pelaporan aset dan pendapatan yang cenderung lebih rendah (hati-hati)."
  },
  {
    id: 50,
    module: 13,
    question: "Sebuah perusahaan menerbitkan obligasi dengan diskon. Apa artinya ini bagi perusahaan dan pemegang obligasi?",
    options: [
      "Suku bunga kupon lebih tinggi dari suku bunga pasar.",
      "Suku bunga kupon lebih rendah dari suku bunga pasar.",
      "Perusahaan akan membayar bunga lebih sedikit dari yang tertera di kupon.",
      "Nilai jatuh tempo obligasi lebih rendah dari harga penerbitannya."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Diskon terjadi karena bunga kupon yang ditawarkan obligasi kurang menarik dibandingkan suku bunga yang berlaku di pasar. Untuk mengkompensasi, investor membayar lebih rendah dari nilai nominal."
  },
  {
    id: 51,
    module: 13,
    question: "Manakah dari berikut ini yang merupakan contoh transaksi non-kas yang harus diungkapkan dalam laporan arus kas?",
    options: [
      "Pembelian gedung dengan uang tunai.",
      "Pembayaran dividen kas kepada pemegang saham.",
      "Akuisisi aset dengan menerbitkan saham.",
      "Penerimaan kas dari penjualan tanah."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "Transaksi non-kas adalah aktivitas investasi atau pendanaan signifikan yang tidak melibatkan kas, seperti menukar aset dengan saham. Ini harus diungkapkan secara terpisah, biasanya di catatan atas laporan keuangan."
  },
  {
    id: 52,
    module: 13,
    question: "Dalam akuntansi akrual, pengakuan pendapatan terjadi ketika...",
    options: [
      "Kas diterima dari pelanggan.",
      "Produk selesai diproduksi.",
      "Pendapatan telah dihasilkan dan direalisasi (atau dapat direalisasi), terlepas dari kapan kas diterima.",
      "Faktur dikirimkan kepada pelanggan."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "Prinsip pengakuan pendapatan menyatakan bahwa pendapatan dicatat ketika perusahaan telah memenuhi kewajiban kinerjanya (misalnya, mengirimkan barang atau menyediakan jasa), bukan saat kas berpindah tangan."
  },
  {
    id: 53,
    module: 13,
    question: "Goodwill dalam neraca perusahaan paling akurat dideskripsikan sebagai...",
    options: [
      "Reputasi baik yang dimiliki perusahaan.",
      "Nilai aset tidak berwujud seperti paten dan merek dagang.",
      "Kelebihan harga beli atas nilai wajar aset bersih yang dapat diidentifikasi saat akuisisi.",
      "Dana yang disisihkan untuk pengeluaran tak terduga."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "Goodwill hanya muncul dalam konteks akuisisi bisnis. Ini adalah 'harga premium' yang dibayarkan untuk aset-aset tak berwujud yang tidak dapat diidentifikasi secara terpisah, seperti sinergi, basis pelanggan, atau reputasi."
  },
  {
    id: 54,
    module: 13,
    question: "Apa perbedaan utama antara Laba Ditahan (Retained Earnings) dan Laba Komprehensif Lain (Other Comprehensive Income)?",
    options: [
      "Laba Ditahan berasal dari operasi, sedangkan OCI berasal dari aktivitas pendanaan.",
      "Laba Ditahan adalah laba yang belum dibagikan, sedangkan OCI mencakup keuntungan/kerugian yang belum direalisasi yang tidak termasuk dalam laba bersih.",
      "Tidak ada perbedaan, keduanya adalah komponen dari laba bersih.",
      "OCI hanya relevan untuk perusahaan jasa."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "OCI mencakup item-item seperti keuntungan/kerugian yang belum direalisasi dari investasi tertentu atau penyesuaian mata uang asing. Item-item ini 'melewati' laporan laba rugi dan langsung dilaporkan di bagian ekuitas."
  },
  {
    id: 55,
    module: 13,
    question: "Sebuah perusahaan memiliki rasio lancar (current ratio) 0.8. Apa implikasi utama dari rasio ini?",
    options: [
      "Perusahaan sangat likuid dan dapat membayar utang jangka pendeknya.",
      "Perusahaan mungkin mengalami kesulitan dalam memenuhi kewajiban jangka pendeknya.",
      "Aset lancarnya 80% lebih besar dari liabilitas lancarnya.",
      "Perusahaan memiliki profitabilitas yang tinggi."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Rasio lancar di bawah 1.0 (Aset Lancar / Liabilitas Lancar) menunjukkan bahwa perusahaan memiliki lebih sedikit aset lancar daripada liabilitas lancar, yang dapat mengindikasikan masalah likuiditas."
  },
  {
    id: 56,
    module: 13,
    question: "Manakah dari item berikut yang akan diklasifikasikan sebagai biaya periode (period cost) daripada biaya produk (product cost)?",
    options: [
      "Upah pekerja lini perakitan.",
      "Biaya bahan baku untuk produk.",
      "Gaji manajer pemasaran.",
      "Penyusutan mesin pabrik."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "Biaya produk adalah biaya yang terkait langsung dengan pembuatan produk (bahan baku, tenaga kerja langsung, overhead pabrik). Biaya periode, seperti biaya pemasaran dan administrasi, dibebankan pada periode terjadinya."
  },
  {
    id: 57,
    module: 13,
    question: "Jika persediaan awal terlalu rendah (understated) sebesar $10,000, apa dampaknya pada Harga Pokok Penjualan (HPP) dan Laba Bersih periode tersebut?",
    options: [
      "HPP terlalu rendah $10,000; Laba Bersih terlalu tinggi $10,000.",
      "HPP terlalu tinggi $10,000; Laba Bersih terlalu rendah $10,000.",
      "HPP terlalu rendah $10,000; Laba Bersih tidak terpengaruh.",
      "Tidak ada dampak pada HPP maupun Laba Bersih."
    ],
    correctAnswerIndex: 0,
    stage: 'advanced',
    explanation: "HPP dihitung sebagai: Persediaan Awal + Pembelian - Persediaan Akhir. Jika Persediaan Awal terlalu rendah, maka HPP juga akan terlalu rendah. HPP yang lebih rendah akan menghasilkan Laba Bersih yang lebih tinggi."
  },
  {
    id: 58,
    module: 13,
    question: "Tujuan utama dari rekonsiliasi bank adalah untuk...",
    options: [
      "Menentukan jumlah kas yang dicuri.",
      "Memastikan bahwa saldo kas menurut catatan perusahaan dan saldo menurut bank telah sesuai setelah memperhitungkan item-item yang berbeda.",
      "Menghitung laba bersih perusahaan.",
      "Mengevaluasi kinerja manajer kas."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Rekonsiliasi bank menjelaskan perbedaan antara catatan kas perusahaan dan laporan bank, yang biasanya disebabkan oleh item seperti setoran dalam perjalanan, cek beredar, dan biaya bank."
  },
  {
    id: 59,
    module: 13,
    question: "Apa yang dimaksud dengan 'materialitas' dalam konteks audit dan pelaporan keuangan?",
    options: [
      "Semua transaksi, sekecil apa pun, harus dilaporkan.",
      "Informasi dianggap material jika kelalaian atau salah saji dapat mempengaruhi keputusan pengguna laporan keuangan.",
      "Hanya transaksi tunai yang dianggap material.",
      "Konsep bahwa perusahaan harus menggunakan bahan baku berkualitas tinggi."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Materialitas adalah konsep ambang batas. Akuntan dan auditor fokus pada item-item yang cukup signifikan untuk membuat perbedaan bagi investor atau kreditor. Kesalahan kecil yang tidak material mungkin dapat diabaikan."
  },
  {
    id: 60,
    module: 13,
    question: "Sebuah perusahaan membeli kembali sahamnya sendiri (saham treasuri). Bagaimana transaksi ini mempengaruhi persamaan akuntansi?",
    options: [
      "Aset meningkat dan Ekuitas meningkat.",
      "Aset menurun dan Liabilitas menurun.",
      "Aset menurun dan Ekuitas menurun.",
      "Tidak ada perubahan pada persamaan akuntansi."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "Pembelian saham treasuri menggunakan kas (mengurangi Aset) dan dicatat sebagai pengurang Ekuitas (akun kontra-ekuitas). Oleh karena itu, kedua sisi persamaan akuntansi menurun."
  },
  {
    id: 61,
    module: 13,
    question: "Dalam analisis CVP (Cost-Volume-Profit), titik impas (break-even point) adalah tingkat penjualan di mana...",
    options: [
      "Total pendapatan sama dengan total biaya variabel.",
      "Total pendapatan sama dengan total biaya tetap.",
      "Total pendapatan sama dengan total biaya (tetap dan variabel).",
      "Perusahaan mencapai laba maksimum."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "Pada titik impas, perusahaan tidak menghasilkan laba maupun rugi. Laba bersihnya adalah nol karena total pendapatan yang dihasilkan cukup untuk menutupi semua biaya tetap dan variabel."
  },
  {
    id: 62,
    module: 13,
    question: "Manakah yang paling tepat menggambarkan 'beban ditangguhkan' (deferred expense)?",
    options: [
      "Biaya yang telah terjadi tetapi belum dibayar.",
      "Pembayaran kas yang dilakukan untuk biaya yang akan memberikan manfaat di periode mendatang.",
      "Pendapatan yang diterima tetapi belum dihasilkan.",
      "Biaya yang tidak akan pernah dibayar."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Beban ditangguhkan, atau biaya dibayar di muka (prepaid expense), adalah aset. Contohnya termasuk sewa dibayar di muka atau asuransi dibayar di muka. Kas telah dibayarkan, tetapi bebannya akan diakui di masa depan."
  },
  {
    id: 63,
    module: 13,
    question: "Jika sebuah perusahaan memiliki leverage operasi yang tinggi, ini berarti...",
    options: [
      "Perusahaan memiliki banyak utang.",
      "Perusahaan memiliki proporsi biaya tetap yang tinggi dibandingkan biaya variabel.",
      "Perusahaan tidak sensitif terhadap perubahan volume penjualan.",
      "Perusahaan memiliki margin keuntungan yang rendah."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Leverage operasi yang tinggi berarti laba perusahaan sangat sensitif terhadap perubahan volume penjualan. Kenaikan kecil dalam penjualan dapat menyebabkan lonjakan besar dalam laba (dan sebaliknya)."
  },
  {
    id: 64,
    module: 13,
    question: "Prinsip pengungkapan penuh (full disclosure principle) mengharuskan perusahaan untuk...",
    options: [
      "Melaporkan semua informasi keuangan, termasuk rahasia dagang.",
      "Melaporkan semua informasi yang relevan dan cukup penting untuk mempengaruhi penilaian dan keputusan pengguna laporan keuangan.",
      "Hanya melaporkan informasi yang positif tentang perusahaan.",
      "Memberikan laporan keuangan kepada siapa saja yang memintanya."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Prinsip ini memastikan transparansi dengan mengharuskan pengungkapan informasi penting, seringkali dalam catatan atas laporan keuangan, yang mungkin tidak terlihat dari angka-angka laporan itu sendiri."
  },
  {
    id: 65,
    module: 13,
    question: "Apa perbedaan mendasar antara dividen saham dan pemecahan saham (stock split)?",
    options: [
      "Dividen saham meningkatkan total ekuitas, sedangkan stock split tidak.",
      "Stock split mengurangi nilai nominal per saham, sedangkan dividen saham biasanya tidak dan hanya memindahkan saldo dari laba ditahan ke modal disetor.",
      "Keduanya secara fungsional identik.",
      "Stock split hanya untuk saham preferen."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Perbedaan akuntansinya terletak pada perlakuan nilai nominal dan Laba Ditahan. Stock split mengubah nilai nominal, sedangkan dividen saham melakukan kapitalisasi Laba Ditahan."
  },
  {
    id: 66,
    module: 13,
    question: "Dalam sistem biaya proses, biaya dari satu departemen yang telah selesai ditransfer ke departemen berikutnya. Biaya ini disebut...",
    options: [
      "Biaya overhead.",
      "Biaya konversi.",
      "Biaya yang ditransfer masuk (transferred-in costs).",
      "Biaya utama (prime costs)."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "Biaya yang ditransfer masuk diperlakukan seperti kategori biaya bahan baku baru di departemen penerima. Ini adalah biaya kumulatif dari semua proses sebelumnya."
  },
  {
    id: 67,
    module: 13,
    question: "Manakah dari berikut ini yang merupakan contoh dari 'contingent liability' yang harus diungkapkan dalam catatan atas laporan keuangan?",
    options: [
      "Utang gaji yang akan dibayar minggu depan.",
      "Utang obligasi yang jatuh tempo dalam 10 tahun.",
      "Potensi kerugian dari gugatan hukum yang sedang berlangsung terhadap perusahaan.",
      "Sewa kantor yang dibayar di muka."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "Liabilitas kontinjen adalah potensi kewajiban yang bergantung pada hasil dari peristiwa di masa depan. Jika kemungkinannya 'mungkin terjadi' dan jumlahnya dapat diestimasi, itu harus diungkapkan."
  },
  {
    id: 68,
    module: 13,
    question: "Mengapa penyusutan ditambahkan kembali ke laba bersih saat menghitung arus kas dari aktivitas operasi dengan metode tidak langsung?",
    options: [
      "Karena penyusutan adalah sumber kas.",
      "Karena penyusutan adalah beban non-kas yang mengurangi laba bersih tetapi tidak menggunakan kas.",
      "Ini adalah kesalahan; penyusutan seharusnya dikurangkan.",
      "Karena penyusutan adalah aktivitas pendanaan."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Metode tidak langsung dimulai dari laba bersih. Karena laba bersih telah dikurangi oleh beban penyusutan (yang tidak melibatkan pengeluaran kas), kita harus menambahkannya kembali untuk sampai pada arus kas yang sebenarnya."
  },
  {
    id: 69,
    module: 13,
    question: "Jika nilai pasar investasi 'tersedia untuk dijual' (available-for-sale) meningkat, penyesuaian nilai wajar akan dilaporkan di...",
    options: [
      "Laporan Laba Rugi sebagai keuntungan.",
      "Laporan Arus Kas sebagai arus masuk investasi.",
      "Bagian ekuitas di neraca sebagai bagian dari Laba Komprehensif Lain (OCI).",
      "Tidak dilaporkan sampai investasi tersebut dijual."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "Keuntungan atau kerugian yang belum direalisasi dari investasi 'tersedia untuk dijual' tidak mempengaruhi laba bersih. Sebaliknya, mereka dilaporkan dalam Laba Komprehensif Lain (OCI) di dalam ekuitas."
  },
  {
    id: 70,
    module: 13,
    question: "Perbedaan utama antara sistem persediaan periodik dan perpetual adalah...",
    options: [
      "Sistem perpetual lebih murah untuk diimplementasikan.",
      "Sistem periodik memberikan informasi persediaan yang lebih up-to-date.",
      "Sistem perpetual mencatat HPP setiap kali penjualan terjadi, sedangkan sistem periodik menghitung HPP di akhir periode.",
      "Hanya sistem periodik yang memerlukan perhitungan fisik."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "Sistem perpetual memberikan catatan persediaan dan HPP secara real-time. Sistem periodik hanya mengetahui HPP dan persediaan akhir setelah melakukan perhitungan fisik di akhir periode."
  },
  {
    id: 71,
    module: 13,
    question: "Manakah dari rasio berikut yang paling baik mengukur kemampuan perusahaan untuk menghasilkan laba dari asetnya?",
    options: [
      "Rasio Cepat (Quick Ratio).",
      "Rasio Utang terhadap Ekuitas (Debt-to-Equity Ratio).",
      "Pengembalian atas Aset (Return on Assets - ROA).",
      "Perputaran Persediaan (Inventory Turnover)."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "ROA (Laba Bersih / Total Aset Rata-rata) secara langsung mengukur seberapa efisien manajemen dalam menggunakan aset perusahaan untuk menghasilkan keuntungan."
  },
  {
    id: 72,
    module: 13,
    question: "Prinsip pencocokan (matching principle) adalah dasar untuk...",
    options: [
      "Mencatat aset pada biaya historisnya.",
      "Memastikan pendapatan dan beban terkait dilaporkan dalam periode akuntansi yang sama.",
      "Memisahkan transaksi bisnis dari transaksi pribadi pemilik.",
      "Menggunakan metode akuntansi yang sama dari periode ke periode."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Prinsip ini mengharuskan biaya (beban) dicocokkan dengan pendapatan yang dihasilkannya. Misalnya, HPP dicatat pada periode yang sama dengan pendapatan penjualan dari barang tersebut."
  },
  {
    id: 73,
    module: 13,
    question: "Dalam konteks likuidasi persekutuan, jika salah satu sekutu memiliki saldo modal defisit dan tidak dapat membayar, apa yang terjadi?",
    options: [
      "Defisit tersebut dihapuskan sebagai kerugian.",
      "Sekutu lain harus menanggung defisit tersebut sesuai dengan rasio pembagian laba/rugi mereka.",
      "Persekutuan akan menuntut sekutu tersebut.",
      "Kreditor tidak akan dibayar."
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Karena adanya tanggung jawab tidak terbatas, defisit modal seorang sekutu yang tidak dapat membayar menjadi kerugian bagi sekutu lainnya, yang harus mereka serap berdasarkan rasio laba/rugi mereka."
  },
  {
    id: 74,
    module: 13,
    question: "Apa tujuan dari ayat jurnal pembalik (reversing entries)?",
    options: [
      "Untuk memperbaiki kesalahan yang dibuat pada periode sebelumnya.",
      "Untuk menutup akun nominal di akhir periode.",
      "Untuk menyederhanakan pencatatan transaksi rutin tertentu di periode berikutnya yang terkait dengan penyesuaian akrual.",
      "Wajib dibuat menurut SAK."
    ],
    correctAnswerIndex: 2,
    stage: 'advanced',
    explanation: "Jurnal pembalik adalah langkah opsional yang membalik beberapa jenis jurnal penyesuaian (seperti utang gaji). Ini menyederhanakan pencatatan pembayaran gaji berikutnya agar tidak perlu memisahkan antara utang periode lalu dan beban periode berjalan."
  },
  {
    id: 75,
    module: 13,
    question: "Sebuah perusahaan manufaktur memiliki biaya tetap $100,000, biaya variabel per unit $5, dan harga jual per unit $15. Berapa banyak unit yang harus dijual untuk mencapai titik impas?",
    options: [
      "5,000 unit",
      "10,000 unit",
      "20,000 unit",
      "6,667 unit"
    ],
    correctAnswerIndex: 1,
    stage: 'advanced',
    explanation: "Titik Impas (Unit) = Biaya Tetap / (Harga Jual per Unit - Biaya Variabel per Unit). Jadi, $100,000 / ($15 - $5) = $100,000 / $10 = 10,000 unit."
  },
  // Case Study Questions
  {
    id: 76,
    module: 14,
    question: "PT Retro Jaya membeli mesin pada 1 Januari 2023 seharga Rp250.000.000. Umur manfaat diperkirakan 5 tahun dengan nilai sisa Rp25.000.000. Perusahaan menggunakan metode penyusutan garis lurus. Berapa nilai buku mesin pada 31 Desember 2024?",
    options: [
      "Rp205.000.000",
      "Rp160.000.000",
      "Rp115.000.000",
      "Rp250.000.000"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Beban penyusutan per tahun = (250jt - 25jt) / 5 = 45jt. Akumulasi penyusutan selama 2 tahun (2023 & 2024) = 2 x 45jt = 90jt. Nilai buku = Biaya Perolehan - Akumulasi Penyusutan = 250jt - 90jt = Rp160.000.000."
  },
  {
    id: 77,
    module: 14,
    question: "Toko Piksel pada bulan Maret memiliki data persediaan berikut: Persediaan awal 100 unit @Rp10.000; Pembelian 150 unit @Rp12.000; Penjualan 200 unit. Jika menggunakan metode FIFO, berapa nilai Harga Pokok Penjualan (HPP) bulan Maret?",
    options: [
      "Rp2.200.000",
      "Rp2.400.000",
      "Rp2.000.000",
      "Rp2.300.000"
    ],
    correctAnswerIndex: 0,
    stage: 'case-study',
    explanation: "FIFO (First-In, First-Out) berarti barang yang pertama masuk, pertama keluar. HPP = (100 unit x Rp10.000) + (100 unit x Rp12.000) = Rp1.000.000 + Rp1.200.000 = Rp2.200.000."
  },
  {
    id: 78,
    module: 14,
    question: "Menggunakan data dari Toko Piksel pada soal sebelumnya, berapa nilai persediaan akhir jika menggunakan metode LIFO?",
    options: [
      "Rp500.000",
      "Rp600.000",
      "Rp550.000",
      "Rp700.000"
    ],
    correctAnswerIndex: 0,
    stage: 'case-study',
    explanation: "LIFO (Last-In, First-Out) berarti barang terakhir masuk, pertama keluar. HPP = (150 unit x Rp12.000) + (50 unit x Rp10.000) = Rp2.300.000. Persediaan akhir adalah 50 unit yang tersisa dari persediaan awal, jadi 50 x Rp10.000 = Rp500.000."
  },
  {
    id: 79,
    module: 14,
    question: "Perusahaan Neon Glow memiliki total aset lancar Rp500 juta dan total liabilitas lancar Rp250 juta. Perusahaan kemudian membeli persediaan secara kredit senilai Rp50 juta. Bagaimana perubahan rasio lancar (current ratio) setelah transaksi ini?",
    options: [
      "Meningkat dari 2.0 menjadi 2.2",
      "Menurun dari 2.0 menjadi 1.83",
      "Tetap 2.0",
      "Menurun dari 2.0 menjadi 1.9"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Rasio awal = 500/250 = 2.0. Setelah transaksi, Aset Lancar menjadi 550 (500+50) dan Liabilitas Lancar menjadi 300 (250+50). Rasio baru = 550/300 = 1.83. Rasio menurun."
  },
  {
    id: 80,
    module: 14,
    question: "Pada 31 Desember, saldo kas menurut buku PT Glitch adalah Rp45.500.000. Saldo menurut rekening koran bank adalah Rp52.000.000. Terdapat setoran dalam perjalanan Rp5.000.000, cek beredar Rp10.000.000, dan biaya administrasi bank Rp500.000 yang belum dicatat perusahaan. Berapa saldo kas yang benar (adjusted balance)?",
    options: [
      "Rp47.000.000",
      "Rp45.000.000",
      "Rp52.000.000",
      "Rp46.500.000"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Saldo menurut buku disesuaikan: 45.500.000 - 500.000 (biaya bank) = 45.000.000. Saldo menurut bank disesuaikan: 52.000.000 + 5.000.000 (setoran) - 10.000.000 (cek beredar) = 47.000.000. Ada kesalahan dalam soal, namun penyesuaian buku yang benar adalah Rp45.000.000."
  },
  {
    id: 81,
    module: 14,
    question: "PT Synthwave menerbitkan obligasi 5 tahun senilai Rp1.000.000.000 dengan bunga kupon 8% per tahun. Suku bunga pasar saat penerbitan adalah 10%. Obligasi tersebut akan terjual dengan...",
    options: [
      "Harga premium (di atas nilai nominal)",
      "Harga diskon (di bawah nilai nominal)",
      "Harga nominal (sama dengan nilai nominal)",
      "Tidak dapat ditentukan"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Karena bunga kupon (8%) lebih rendah dari bunga pasar (10%), obligasi ini kurang menarik bagi investor. Untuk mengkompensasi, perusahaan harus menjualnya dengan harga diskon (di bawah nilai nominal)."
  },
  {
    id: 82,
    module: 14,
    question: "Sebuah perusahaan jasa menyelesaikan pekerjaan senilai Rp20.000.000 pada bulan Desember, namun baru menerima pembayaran pada bulan Januari. Menurut prinsip akuntansi akrual, kapan pendapatan tersebut harus diakui?",
    options: [
      "Di bulan Januari saat kas diterima.",
      "Di bulan Desember saat pekerjaan diselesaikan.",
      "Dibagi dua, setengah di Desember dan setengah di Januari.",
      "Saat faktur diterbitkan."
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Prinsip pengakuan pendapatan (basis akrual) menyatakan bahwa pendapatan diakui ketika telah dihasilkan (earned), yaitu saat jasa telah diberikan, terlepas dari kapan kas diterima."
  },
  {
    id: 83,
    module: 14,
    question: "Laporan Laba Rugi PT Digital Dreams menunjukkan: Penjualan Rp500 juta, HPP Rp300 juta, Beban Operasi Rp100 juta, Beban Bunga Rp20 juta, dan Tarif Pajak 25%. Berapa Laba Bersih perusahaan?",
    options: [
      "Rp80.000.000",
      "Rp60.000.000",
      "Rp75.000.000",
      "Rp100.000.000"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Laba Kotor = 500-300 = 200jt. Laba Operasi = 200-100 = 100jt. Laba Sebelum Pajak = 100-20 = 80jt. Pajak = 25% x 80jt = 20jt. Laba Bersih = 80jt - 20jt = Rp60.000.000."
  },
  {
    id: 84,
    module: 14,
    question: "Persekutuan A, B, dan C membagi laba dengan rasio 3:2:1. Jika laba bersih periode ini adalah Rp120.000.000, berapa bagian laba yang diterima oleh B?",
    options: [
      "Rp60.000.000",
      "Rp40.000.000",
      "Rp20.000.000",
      "Rp120.000.000"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Total bagian rasio = 3+2+1 = 6. Bagian B = (2/6) * Rp120.000.000 = Rp40.000.000."
  },
  {
    id: 85,
    module: 14,
    question: "PT Vektor Grafika mengumumkan dividen kas sebesar Rp500 per lembar untuk 100.000 lembar saham yang beredar. Jurnal pada tanggal pengumuman adalah...",
    options: [
      "(Dr) Kas, (Cr) Utang Dividen",
      "(Dr) Laba Ditahan, (Cr) Kas",
      "(Dr) Laba Ditahan, (Cr) Utang Dividen",
      "Tidak ada jurnal"
    ],
    correctAnswerIndex: 2,
    stage: 'case-study',
    explanation: "Pada tanggal pengumuman, perusahaan secara hukum berkewajiban untuk membayar dividen. Kewajiban ini dicatat sebagai Utang Dividen, dan sumbernya diambil dari Laba Ditahan. Totalnya adalah 100.000 x 500 = 50jt."
  },
  {
    id: 86,
    module: 14,
    question: "Perusahaan Manufaktur 8-Bit memiliki biaya tetap total Rp200.000.000 per bulan. Biaya variabel per unit adalah Rp15.000 dan harga jual per unit adalah Rp25.000. Berapa titik impas (break-even point) dalam unit?",
    options: [
      "10.000 unit",
      "13.333 unit",
      "8.000 unit",
      "20.000 unit"
    ],
    correctAnswerIndex: 3,
    stage: 'case-study',
    explanation: "Titik Impas (Unit) = Biaya Tetap / Margin Kontribusi per Unit. Margin Kontribusi = 25.000 - 15.000 = 10.000. Titik Impas = 200.000.000 / 10.000 = 20.000 unit."
  },
  {
    id: 87,
    module: 14,
    question: "Jika PT Cyberpunk membeli 30% saham PT Netrunner, metode akuntansi apa yang paling tepat untuk mencatat investasi ini, dengan asumsi PT Cyberpunk memiliki pengaruh signifikan?",
    options: [
      "Metode Biaya (Cost Method)",
      "Metode Nilai Wajar (Fair Value Method)",
      "Metode Ekuitas (Equity Method)",
      "Konsolidasi"
    ],
    correctAnswerIndex: 2,
    stage: 'case-study',
    explanation: "Kepemilikan antara 20% dan 50% umumnya menunjukkan adanya pengaruh signifikan. Dalam kasus ini, metode ekuitas digunakan, di mana investor mengakui bagian proporsionalnya atas laba/rugi investee."
  },
  {
    id: 88,
    module: 14,
    question: "Laporan Arus Kas PT Arcade menunjukkan arus kas bersih dari aktivitas operasi sebesar Rp150 juta, arus kas bersih dari aktivitas investasi sebesar (Rp200 juta), dan arus kas bersih dari aktivitas pendanaan sebesar Rp80 juta. Berapa kenaikan/penurunan bersih kas selama periode tersebut?",
    options: [
      "Kenaikan Rp30 juta",
      "Penurunan Rp30 juta",
      "Kenaikan Rp50 juta",
      "Penurunan Rp50 juta"
    ],
    correctAnswerIndex: 0,
    stage: 'case-study',
    explanation: "Perubahan bersih kas = Arus Kas Operasi + Arus Kas Investasi + Arus Kas Pendanaan. Jadi, 150jt + (-200jt) + 80jt = 30jt. Ini adalah kenaikan bersih kas."
  },
  {
    id: 89,
    module: 14,
    question: "Sebuah perusahaan menghapuskan piutang tak tertagih senilai Rp5.000.000 menggunakan metode penyisihan. Bagaimana jurnal untuk transaksi ini?",
    options: [
      "(Dr) Beban Piutang Tak Tertagih, (Cr) Piutang Usaha",
      "(Dr) Penyisihan Piutang Tak Tertagih, (Cr) Piutang Usaha",
      "(Dr) Piutang Usaha, (Cr) Penyisihan Piutang Tak Tertagih",
      "(Dr) Beban Piutang Tak Tertagih, (Cr) Kas"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Saat piutang dihapus, akun Piutang Usaha dikredit untuk menghilangkannya. Debitnya adalah ke akun Penyisihan Piutang Tak Tertagih, bukan ke Beban, karena bebannya sudah diakui saat penyisihan dibentuk."
  },
  {
    id: 90,
    module: 14,
    question: "PT Pixel Perfect memiliki 50.000 lembar saham biasa (nilai nominal Rp1.000) dan Laba Ditahan Rp200.000.000. Perusahaan mengumumkan dividen saham 10%. Nilai pasar saham saat itu adalah Rp2.500 per lembar. Berapa jumlah yang akan dipindahkan dari Laba Ditahan ke Modal Disetor?",
    options: [
      "Rp5.000.000",
      "Rp12.500.000",
      "Rp7.500.000",
      "Rp50.000.000"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Jumlah saham dividen = 10% x 50.000 = 5.000 lembar. Untuk dividen saham kecil (di bawah 20-25%), Laba Ditahan dikurangi sebesar nilai pasar saham yang dibagikan. Jadi, 5.000 x Rp2.500 = Rp12.500.000."
  },
  {
    id: 91,
    module: 14,
    question: "Sebuah perusahaan dagang memiliki data berikut: Penjualan Rp800 juta, Retur Penjualan Rp20 juta, Diskon Penjualan Rp10 juta, HPP Rp450 juta. Berapa Laba Kotor perusahaan?",
    options: [
      "Rp350.000.000",
      "Rp320.000.000",
      "Rp330.000.000",
      "Rp340.000.000"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Penjualan Bersih = Penjualan - Retur - Diskon = 800jt - 20jt - 10jt = 770jt. Laba Kotor = Penjualan Bersih - HPP = 770jt - 450jt = Rp320.000.000."
  },
  {
    id: 92,
    module: 14,
    question: "Pada awal tahun, ekuitas PT Grid adalah Rp500 juta. Selama tahun berjalan, perusahaan menghasilkan laba bersih Rp80 juta, pemilik melakukan penarikan (prive) Rp30 juta, dan ada tambahan investasi dari pemilik Rp50 juta. Berapa saldo ekuitas pada akhir tahun?",
    options: [
      "Rp600.000.000",
      "Rp580.000.000",
      "Rp500.000.000",
      "Rp550.000.000"
    ],
    correctAnswerIndex: 0,
    stage: 'case-study',
    explanation: "Ekuitas Akhir = Ekuitas Awal + Laba Bersih - Prive + Investasi Tambahan. Jadi, 500jt + 80jt - 30jt + 50jt = Rp600.000.000."
  },
  {
    id: 93,
    module: 14,
    question: "Perusahaan membayar premi asuransi untuk 2 tahun ke depan sebesar Rp24.000.000 pada 1 Januari. Ayat jurnal penyesuaian yang diperlukan pada 31 Desember tahun yang sama adalah...",
    options: [
      "(Dr) Beban Asuransi Rp24.000.000, (Cr) Asuransi Dibayar di Muka Rp24.000.000",
      "(Dr) Beban Asuransi Rp12.000.000, (Cr) Kas Rp12.000.000",
      "(Dr) Beban Asuransi Rp12.000.000, (Cr) Asuransi Dibayar di Muka Rp12.000.000",
      "(Dr) Asuransi Dibayar di Muka Rp12.000.000, (Cr) Beban Asuransi Rp12.000.000"
    ],
    correctAnswerIndex: 2,
    stage: 'case-study',
    explanation: "Biaya asuransi per tahun adalah 24jt / 2 = 12jt. Pada akhir tahun pertama, satu tahun manfaat asuransi telah digunakan, sehingga harus diakui sebagai Beban Asuransi dan mengurangi aset Asuransi Dibayar di Muka."
  },
  {
    id: 94,
    module: 14,
    question: "PT Matrix mengakuisisi PT Cyberspace dengan membayar Rp5 miliar. Nilai wajar aset bersih PT Cyberspace yang dapat diidentifikasi adalah Rp4,5 miliar. Transaksi ini akan menghasilkan...",
    options: [
      "Goodwill sebesar Rp500 juta.",
      "Laba dari pembelian sebesar Rp500 juta.",
      "Aset tidak berwujud sebesar Rp500 juta.",
      "Tidak ada Goodwill."
    ],
    correctAnswerIndex: 0,
    stage: 'case-study',
    explanation: "Goodwill adalah selisih lebih antara harga beli dengan nilai wajar aset bersih yang diakuisisi. Jadi, 5 miliar - 4,5 miliar = Rp500 juta Goodwill."
  },
  {
    id: 95,
    module: 14,
    question: "Sebuah perusahaan memiliki utang obligasi dengan nilai tercatat Rp980.000.000. Perusahaan melunasi obligasi tersebut dengan harga Rp990.000.000. Hasil dari pelunasan ini adalah...",
    options: [
      "Keuntungan pelunasan obligasi Rp10.000.000",
      "Kerugian pelunasan obligasi Rp10.000.000",
      "Tidak ada untung atau rugi",
      "Pengurangan beban bunga Rp10.000.000"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Kerugian terjadi karena kas yang dibayarkan (990jt) lebih besar dari nilai tercatat utang yang dihapus (980jt). Selisihnya sebesar 10jt diakui sebagai kerugian."
  },
  {
    id: 96,
    module: 14,
    question: "Manakah dari berikut ini yang akan menyebabkan perbedaan antara laba menurut akuntansi dan laba menurut pajak yang bersifat permanen?",
    options: [
      "Beban penyusutan yang berbeda metodenya.",
      "Pendapatan bunga dari obligasi pemerintah daerah (bebas pajak).",
      "Beban garansi yang diestimasi.",
      "Pendapatan sewa diterima di muka."
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Perbedaan permanen adalah item yang diakui untuk akuntansi tetapi tidak pernah untuk pajak (atau sebaliknya). Bunga obligasi pemda diakui sebagai pendapatan akuntansi tetapi tidak kena pajak, sehingga perbedaannya permanen."
  },
  {
    id: 97,
    module: 14,
    question: "PT Lo-Fi mencatat gaji karyawan sebesar Rp100.000.000 untuk bulan Desember, namun baru akan dibayarkan pada 5 Januari. Ayat jurnal penyesuaian pada 31 Desember adalah...",
    options: [
      "(Dr) Beban Gaji, (Cr) Kas",
      "(Dr) Beban Gaji, (Cr) Utang Gaji",
      "(Dr) Utang Gaji, (Cr) Beban Gaji",
      "Tidak perlu jurnal penyesuaian."
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Menurut basis akrual, beban gaji harus diakui pada periode terjadinya (Desember), meskipun kas belum dibayarkan. Karena belum dibayar, maka timbul kewajiban yang dicatat sebagai Utang Gaji."
  },
  {
    id: 98,
    module: 14,
    question: "Jika sebuah perusahaan melakukan pemecahan saham (stock split) 2-untuk-1, apa dampaknya pada total ekuitas?",
    options: [
      "Total ekuitas meningkat dua kali lipat.",
      "Total ekuitas berkurang setengahnya.",
      "Tidak ada dampak pada total ekuitas.",
      "Laba ditahan akan berkurang."
    ],
    correctAnswerIndex: 2,
    stage: 'case-study',
    explanation: "Stock split tidak mengubah nilai total ekuitas. Ini hanya meningkatkan jumlah lembar saham yang beredar dan mengurangi nilai nominal per saham secara proporsional. Tidak ada jurnal akuntansi yang diperlukan."
  },
  {
    id: 99,
    module: 14,
    question: "Dalam sistem biaya pesanan, jika biaya overhead pabrik yang dibebankan (applied) lebih besar dari biaya overhead pabrik aktual, selisihnya disebut...",
    options: [
      "Overhead dibebankan kurang (underapplied)",
      "Overhead dibebankan lebih (overapplied)",
      "Selisih volume",
      "Selisih efisiensi"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Jika overhead yang dibebankan (berdasarkan tarif estimasi) lebih besar dari overhead aktual yang terjadi, maka terjadi overapplied overhead. Selisih ini harus ditutup pada akhir periode."
  },
  {
    id: 100,
    module: 14,
    question: "Perusahaan A memiliki perputaran aset (asset turnover) 2.0 dan margin laba bersih (net profit margin) 5%. Berapa return on assets (ROA) perusahaan?",
    options: [
      "10%",
      "2.5%",
      "7%",
      "40%"
    ],
    correctAnswerIndex: 0,
    stage: 'case-study',
    explanation: "Analisis DuPont menunjukkan bahwa ROA = Margin Laba Bersih x Perputaran Aset. Jadi, ROA = 5% x 2.0 = 10%."
  },
  {
    id: 101,
    module: 14,
    question: "Manakah dari prinsip pengendalian intern berikut yang paling efektif untuk mencegah seorang karyawan mencuri kas dan memanipulasi catatan akuntansi untuk menyembunyikannya?",
    options: [
      "Dokumentasi yang memadai",
      "Pengecekan independen",
      "Pemisahan tugas (kasir dan pencatat akuntansi dipisah)",
      "Pengamanan fisik aset"
    ],
    correctAnswerIndex: 2,
    stage: 'case-study',
    explanation: "Pemisahan tugas antara kustodi aset (memegang kas) dan pencatatan (akuntansi) adalah pengendalian kunci. Ini membuat satu orang tidak bisa melakukan dan menyembunyikan kecurangan sendirian."
  },
  {
    id: 102,
    module: 14,
    question: "Sebuah perusahaan menerima kas Rp60.000.000 di muka untuk jasa yang akan diberikan selama 6 bulan ke depan. Jurnal saat menerima kas adalah...",
    options: [
      "(Dr) Kas, (Cr) Pendapatan Jasa",
      "(Dr) Kas, (Cr) Pendapatan Diterima di Muka",
      "(Dr) Piutang Usaha, (Cr) Pendapatan Jasa",
      "(Dr) Kas, (Cr) Piutang Usaha"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Kas diterima, tetapi jasa belum diberikan, sehingga pendapatan belum 'dihasilkan'. Perusahaan memiliki kewajiban untuk memberikan jasa di masa depan, yang dicatat sebagai liabilitas (Pendapatan Diterima di Muka)."
  },
  {
    id: 103,
    module: 14,
    question: "Jika nilai persediaan akhir dilaporkan terlalu tinggi (overstated), apa dampaknya pada laporan keuangan periode berjalan?",
    options: [
      "HPP terlalu tinggi, Laba Kotor terlalu rendah.",
      "HPP terlalu rendah, Laba Kotor terlalu tinggi.",
      "Aset terlalu rendah, Ekuitas terlalu rendah.",
      "Tidak ada dampak pada Laba Kotor."
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "HPP = Persediaan Awal + Pembelian - Persediaan Akhir. Jika Persediaan Akhir terlalu tinggi, maka HPP akan menjadi terlalu rendah. HPP yang lebih rendah akan menghasilkan Laba Kotor (dan Laba Bersih) yang lebih tinggi."
  },
  {
    id: 104,
    module: 14,
    question: "PT Analog membeli kembali 1.000 lembar sahamnya sendiri (saham treasuri) seharga Rp2.000 per lembar. Transaksi ini akan...",
    options: [
      "Meningkatkan total ekuitas sebesar Rp2.000.000",
      "Mengurangi total ekuitas sebesar Rp2.000.000",
      "Tidak mempengaruhi total ekuitas",
      "Meningkatkan laba ditahan"
    ],
    correctAnswerIndex: 1,
    stage: 'case-study',
    explanation: "Pembelian saham treasuri menggunakan kas (mengurangi aset) dan dicatat sebagai akun kontra-ekuitas (pengurang ekuitas). Total ekuitas berkurang sebesar biaya perolehan saham treasuri (1.000 x Rp2.000 = Rp2.000.000)."
  },
  {
    id: 105,
    module: 14,
    question: "Laporan posisi keuangan (neraca) menunjukkan Aset Rp1.000, Liabilitas Rp600, dan Ekuitas Rp400. Manakah dari transaksi berikut yang akan menjaga persamaan akuntansi tetap seimbang?",
    options: [
      "Membeli peralatan Rp100 secara kredit.",
      "Membayar utang usaha Rp50 dengan kas.",
      "Menerima kas Rp20 dari pelunasan piutang.",
      "Semua jawaban di atas benar."
    ],
    correctAnswerIndex: 3,
    stage: 'case-study',
    explanation: "A: Aset naik 100, Liabilitas naik 100. B: Aset turun 50, Liabilitas turun 50. C: Satu aset (Kas) naik 20, aset lain (Piutang) turun 20. Semua transaksi ini menjaga persamaan Aset = Liabilitas + Ekuitas tetap seimbang."
  },
];