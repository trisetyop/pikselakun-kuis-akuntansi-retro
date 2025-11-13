export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  module: number;
  stage: 'basic' | 'advanced' | 'case-study';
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
  },
  {
    id: 2,
    module: 1,
    question: "Pihak eksternal utama yang menggunakan informasi akuntansi untuk mengambil keputusan kredit adalah...",
    options: ["Manajer Pemasaran", "Kreditor", "Serikat Pekerja", "Karyawan"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 3,
    module: 1,
    question: "Prinsip akuntansi yang menyatakan bahwa aset harus dicatat berdasarkan biaya perolehannya (harga saat transaksi terjadi) adalah...",
    options: ["Prinsip Entitas Ekonomi", "Prinsip Pengakuan Pendapatan", "Prinsip Biaya Historis (Historical Cost Principle)", "Prinsip Konsistensi"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  // Modul 2
  {
    id: 4,
    module: 2,
    question: "Persamaan dasar akuntansi yang paling tepat adalah...",
    options: ["Aset = Modal - Liabilitas", "Aset = Liabilitas + Ekuitas", "Liabilitas = Aset + Ekuitas", "Aset = Pendapatan - Beban"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 5,
    module: 2,
    question: "Sebuah perusahaan membayar sewa kantor untuk 1 tahun ke depan senilai Rp12.000.000. Jurnal untuk mencatat transaksi ini adalah...",
    options: ["(Dr) Beban Sewa Rp12.000.000, (Cr) Kas Rp12.000.000", "(Dr) Sewa Dibayar di Muka Rp12.000.000, (Cr) Kas Rp12.000.000", "(Dr) Kas Rp12.000.000, (Cr) Pendapatan Sewa Rp12.000.000", "(Dr) Beban Sewa Rp12.000.000, (Cr) Utang Sewa Rp12.000.000"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 6,
    module: 2,
    question: "Akun manakah di bawah ini yang memiliki saldo normal di sisi Kredit?",
    options: ["Kas", "Piutang Usaha", "Pendapatan Jasa", "Beban Gaji"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  {
    id: 7,
    module: 2,
    question: "Proses memindahkan ayat jurnal dari jurnal umum ke buku besar disebut...",
    options: ["Menjurnal", "Posting", "Meringkas", "Menganalisis"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  // Modul 3
  {
    id: 8,
    module: 3,
    question: "Tujuan utama dibuatnya Neraca Saldo Setelah Penyesuaian (Adjusted Trial Balance) adalah...",
    options: ["Untuk menutup akun-akun nominal", "Untuk memastikan semua transaksi sudah dicatat", "Untuk memverifikasi bahwa total debit sama dengan total kredit setelah jurnal penyesuaian diposting", "Untuk menyiapkan jurnal pembalik"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  {
    id: 9,
    module: 3,
    question: "Akun-akun yang ditutup pada akhir periode akuntansi melalui jurnal penutup adalah...",
    options: ["Aset, Liabilitas, dan Ekuitas", "Pendapatan, Beban, dan Prive (Penarikan)", "Hanya akun Pendapatan dan Beban", "Semua akun yang ada di neraca lajur"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 10,
    module: 3,
    question: "Jika dalam neraca saldo, akun Perlengkapan menunjukkan saldo Rp5.000.000, dan pada akhir periode sisa perlengkapan yang ada adalah Rp2.000.000, maka ayat jurnal penyesuaiannya adalah...",
    options: ["(Dr) Perlengkapan Rp3.000.000, (Cr) Beban Perlengkapan Rp3.000.000", "(Dr) Beban Perlengkapan Rp2.000.000, (Cr) Perlengkapan Rp2.000.000", "(Dr) Beban Perlengkapan Rp3.000.000, (Cr) Perlengkapan Rp3.000.000", "(Dr) Perlengkapan Rp2.000.000, (Cr) Beban Perlengkapan Rp2.000.000"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  {
    id: 11,
    module: 3,
    question: "Neraca Saldo Setelah Penutupan (Post-Closing Trial Balance) hanya akan berisi akun-akun...",
    options: ["Nominal", "Pendapatan dan Beban", "Riil (Aset, Liabilitas, dan Ekuitas)", "Ikhtisar Laba/Rugi"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  // Modul 4
  {
    id: 12,
    module: 4,
    question: "Laporan keuangan yang menyajikan informasi mengenai aset, liabilitas, dan ekuitas perusahaan pada suatu tanggal tertentu disebut...",
    options: ["Laporan Laba Rugi", "Laporan Arus Kas", "Laporan Posisi Keuangan (Neraca)", "Laporan Perubahan Ekuitas"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  {
    id: 13,
    module: 4,
    question: "Dalam Laporan Laba Rugi, selisih antara Penjualan Bersih dengan Harga Pokok Penjualan (HPP) disebut...",
    options: ["Laba Usaha", "Laba Bersih", "Laba Kotor", "Pendapatan Operasional"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  {
    id: 14,
    module: 4,
    question: "Laporan yang menjelaskan perubahan modal pemilik selama satu periode akuntansi (modal awal, laba/rugi bersih, penarikan, dan modal akhir) adalah...",
    options: ["Laporan Arus Kas", "Neraca", "Laporan Laba Rugi", "Laporan Perubahan Ekuitas"],
    correctAnswerIndex: 3,
    stage: 'basic',
  },
  {
    id: 15,
    module: 4,
    question: "Aktivitas penerimaan kas dari pelanggan dan pembayaran kas kepada pemasok dalam Laporan Arus Kas diklasifikasikan sebagai aktivitas...",
    options: ["Operasi", "Investasi", "Pendanaan", "Non-Kas"],
    correctAnswerIndex: 0,
    stage: 'basic',
  },
  // Modul 5
  {
    id: 16,
    module: 5,
    question: "Syarat pembayaran 2/10, n/30 berarti...",
    options: ["Pembeli akan mendapat diskon 2% jika membayar dalam 30 hari.", "Pembeli akan mendapat diskon 2% jika membayar dalam 10 hari, atau membayar penuh dalam 30 hari.", "Pembeli harus membayar 2% di muka dan sisanya dalam 10 hingga 30 hari.", "Penjual akan memberi diskon 10% jika dibayar dalam 2 hari."],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 17,
    module: 5,
    question: "Jurnal khusus yang digunakan untuk mencatat semua transaksi penjualan barang dagang secara kredit adalah...",
    options: ["Jurnal Penerimaan Kas", "Jurnal Pengeluaran Kas", "Jurnal Penjualan", "Jurnal Pembelian"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  {
    id: 18,
    module: 5,
    question: "Sebuah perusahaan dagang membeli barang seharga Rp10.000.000 dengan syarat FOB Shipping Point. Biaya angkut sebesar Rp500.000 dibayar oleh penjual namun menjadi tanggungan pembeli. Jurnal yang dibuat oleh pembeli adalah...",
    options: ["(Dr) Pembelian Rp10.000.000, (Cr) Utang Dagang Rp10.000.000", "(Dr) Pembelian Rp10.000.000, (Dr) Beban Angkut Pembelian Rp500.000, (Cr) Utang Dagang Rp10.500.000", "(Dr) Pembelian Rp10.500.000, (Cr) Utang Dagang Rp10.500.000", "(Dr) Pembelian Rp10.000.000, (Cr) Kas Rp500.000, (Cr) Utang Dagang Rp9.500.000"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 19,
    module: 5,
    question: "Dalam sistem persediaan perpetual, jurnal untuk mencatat penjualan barang dagang secara kredit akan terdiri dari dua pasang ayat jurnal, yaitu untuk mencatat piutang dan...",
    options: ["Mencatat Harga Pokok Penjualan (HPP) dan mengurangi Persediaan", "Mencatat diskon penjualan", "Mencatat penerimaan kas", "Mencatat retur penjualan"],
    correctAnswerIndex: 0,
    stage: 'basic',
  },
  // Modul 6
  {
    id: 20,
    module: 6,
    question: "Salah satu karakteristik utama dari persekutuan (firma) adalah...",
    options: ["Tanggung jawab tidak terbatas (unlimited liability) bagi sekutu umum", "Adanya saham yang dapat diperjualbelikan", "Pajak berganda (pada laba entitas dan dividen)", "Umur yang tidak terbatas (unlimited life)"],
    correctAnswerIndex: 0,
    stage: 'basic',
  },
  {
    id: 21,
    module: 6,
    question: "A dan B membentuk persekutuan. A menyetor kas Rp100 juta dan B menyetor tanah dengan nilai wajar Rp150 juta. Jurnal untuk mencatat pembentukan persekutuan adalah...",
    options: ["(Dr) Kas Rp100.000.000, (Dr) Aset Tetap Rp150.000.000, (Cr) Modal Persekutuan Rp250.000.000", "(Dr) Kas Rp250.000.000, (Cr) Modal A Rp100.000.000, (Cr) Modal B Rp150.000.000", "(Dr) Kas Rp100.000.000, (Dr) Tanah Rp150.000.000, (Cr) Modal A Rp100.000.000, (Cr) Modal B Rp150.000.000", "(Dr) Modal A Rp100.000.000, (Dr) Modal B Rp150.000.000, (Cr) Kas Rp250.000.000"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  {
    id: 22,
    module: 6,
    question: "Jika perjanjian persekutuan tidak menyebutkan rasio pembagian laba/rugi, maka laba/rugi akan dibagi...",
    options: ["Berdasarkan rasio modal awal", "Berdasarkan rasio modal akhir", "Sama rata di antara para sekutu", "Berdasarkan kontribusi waktu kerja"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  {
    id: 23,
    module: 6,
    question: "Proses berakhirnya persekutuan, di mana aset-aset non-kas dijual, utang dibayar, dan sisa kas dibagikan kepada sekutu disebut...",
    options: ["Pembentukan", "Revaluasi", "Likuidasi", "Reorganisasi"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  // Modul 7
  {
    id: 24,
    module: 7,
    question: "Keuntungan utama dari bentuk badan usaha Perseroan Terbatas (PT) dibandingkan persekutuan adalah...",
    options: ["Tanggung jawab terbatas (limited liability) bagi pemegang saham", "Mudah didirikan", "Tidak ada pemisahan antara pemilik dan manajemen", "Tidak dikenakan pajak penghasilan badan"],
    correctAnswerIndex: 0,
    stage: 'basic',
  },
  {
    id: 25,
    module: 7,
    question: "PT Jaya menerbitkan 1.000 lembar saham biasa (nilai nominal Rp10.000 per lembar) dengan harga kurs 105 (Rp10.500 per lembar). Jurnal untuk mencatat transaksi ini adalah...",
    options: ["(Dr) Kas Rp10.500.000, (Cr) Modal Saham Biasa Rp10.500.000", "(Dr) Kas Rp10.500.000, (Cr) Modal Saham Biasa Rp10.000.000, (Cr) Agio Saham Biasa Rp500.000", "(Dr) Kas Rp10.000.000, (Dr) Disagio Saham Biasa Rp500.000, (Cr) Modal Saham Biasa Rp10.500.000", "(Dr) Modal Saham Biasa Rp10.000.000, (Dr) Agio Saham Biasa Rp500.000, (Cr) Kas Rp10.500.000"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 26,
    module: 7,
    question: "Saham yang telah diterbitkan oleh perusahaan dan kemudian dibeli kembali oleh perusahaan itu sendiri disebut...",
    options: ["Saham Preferen", "Saham Treasuri (Treasury Stock)", "Saham Bonus", "Saham Dipesan"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 27,
    module: 7,
    question: "Jenis saham yang memberikan hak prioritas kepada pemiliknya dalam pembagian dividen dan pembagian aset saat likuidasi adalah...",
    options: ["Saham Biasa", "Saham Preferen", "Saham Treasuri", "Opsi Saham"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  // Modul 8
  {
    id: 28,
    module: 8,
    question: "Kumpulan laba bersih perusahaan yang tidak dibagikan kepada pemegang saham sebagai dividen disebut...",
    options: ["Modal Disetor", "Agio Saham", "Laba Ditahan (Retained Earnings)", "Modal Kerja"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  {
    id: 29,
    module: 8,
    question: "Terdapat tiga tanggal penting dalam pembagian dividen kas, yaitu...",
    options: ["Tanggal Pengumuman, Tanggal Pencatatan, Tanggal Pembayaran", "Tanggal Pengumuman, Tanggal Pencatatan, Tanggal Pembayaran", "Tanggal RUPS, Tanggal Pengumuman, Tanggal Pembayaran", "Tanggal Pencatatan, Tanggal Pembayaran, Tanggal Pelaporan"],
    correctAnswerIndex: 0,
    stage: 'basic',
  },
  {
    id: 30,
    module: 8,
    question: "Pembagian dividen dalam bentuk saham (dividen saham) akan...",
    options: ["Mengurangi total ekuitas", "Menambah total liabilitas", "Tidak mengubah total ekuitas, hanya memindahkan saldo dari Laba Ditahan ke Modal Saham", "Menambah total aset"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  // Modul 9
  {
    id: 31,
    module: 9,
    question: "Utang yang diharapkan akan dilunasi dalam jangka waktu lebih dari satu tahun atau satu siklus operasi normal perusahaan disebut...",
    options: ["Utang Lancar", "Utang Jangka Panjang", "Ekuitas", "Utang Gaji"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 32,
    module: 9,
    question: "Jika obligasi dijual dengan harga di atas nilai nominalnya, selisihnya disebut...",
    options: ["Premium (Agio Obligasi)", "Diskon (Disagio Obligasi)", "Bunga Obligasi", "Nilai Residu"],
    correctAnswerIndex: 0,
    stage: 'basic',
  },
  {
    id: 33,
    module: 9,
    question: "Investasi dalam saham perusahaan lain yang kepemilikannya kurang dari 20% dan bertujuan untuk diperdagangkan (trading) dicatat menggunakan metode...",
    options: ["Biaya (Cost Method)", "Nilai Wajar (Fair Value Method)", "Ekuitas (Equity Method)", "Konsolidasi"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  // Modul 10
  {
    id: 34,
    module: 10,
    question: "Sistem perhitungan biaya (costing) yang digunakan oleh perusahaan yang memproduksi produk unik, berbeda, atau berdasarkan pesanan khusus pelanggan adalah...",
    options: ["Job Order Costing (Biaya Pesanan)", "Process Costing (Biaya Proses)", "Activity Based Costing (ABC)", "Standard Costing"],
    correctAnswerIndex: 0,
    stage: 'basic',
  },
  {
    id: 35,
    module: 10,
    question: "Tiga komponen utama biaya produksi (biaya manufaktur) adalah...",
    options: ["Bahan Baku Langsung, Tenaga Kerja Langsung, dan Overhead Pabrik", "Biaya Pemasaran, Biaya Administrasi, dan Biaya Penjualan", "Bahan Baku, Tenaga Kerja, dan Laba", "Biaya Tetap, Biaya Variabel, dan Biaya Semi-Variabel"],
    correctAnswerIndex: 0,
    stage: 'basic',
  },
  {
    id: 36,
    module: 10,
    question: "Dokumen utama yang digunakan dalam Job Order Costing untuk mengakumulasi biaya bahan baku langsung, tenaga kerja langsung, dan overhead pabrik yang dibebankan ke suatu pesanan adalah...",
    options: ["Faktur Pembelian", "Kartu Biaya Pesanan (Job Cost Sheet)", "Kartu Jam Kerja", "Laporan Laba Rugi"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  // Modul 11
  {
    id: 37,
    module: 11,
    question: "Sistem perhitungan biaya (costing) yang paling cocok untuk perusahaan yang memproduksi produk massal, homogen, dan melalui serangkaian proses berkelanjutan (seperti pabrik semen atau kilang minyak) adalah...",
    options: ["Job Order Costing (Biaya Pesanan)", "Process Costing (Biaya Proses)", "Operation Costing", "Target Costing"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 38,
    module: 11,
    question: "Dalam process costing, biaya per unit dihitung dengan cara...",
    options: ["Total biaya produksi dibagi jumlah pesanan", "Total biaya produksi dalam satu departemen dibagi dengan unit ekuivalen", "Total biaya bahan baku dibagi total jam kerja", "Total overhead pabrik dibagi total unit yang selesai"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 39,
    module: 11,
    question: "Unit ekuivalen adalah...",
    options: ["Jumlah unit yang selesai dan ditransfer keluar", "Jumlah unit yang masih dalam proses akhir", "Ukuran yang menyatakan jumlah unit selesai (100%) yang setara dengan unit yang telah diproses sebagian", "Jumlah unit yang rusak dalam proses"],
    correctAnswerIndex: 2,
    stage: 'basic',
  },
  // Modul 12
  {
    id: 40,
    module: 12,
    question: "Suatu sistem yang terdiri dari manusia, prosedur, dan sumber daya (termasuk teknologi) yang dirancang untuk mengumpulkan, mencatat, memproses, dan melaporkan informasi keuangan disebut...",
    options: ["Sistem Pengendalian Intern", "Sistem Informasi Akuntansi (SIA)", "Sistem Manajemen Basis Data", "Sistem Perencanaan Sumber Daya Perusahaan (ERP)"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 41,
    module: 12,
    question: "Tujuan utama dari pengendalian intern (internal control) adalah, kecuali...",
    options: ["Menjaga keamanan aset perusahaan", "Mendorong efisiensi operasional", "Memastikan kepatuhan terhadap hukum dan peraturan", "Menjamin perusahaan pasti mendapatkan laba maksimum"],
    correctAnswerIndex: 3,
    stage: 'basic',
  },
  {
    id: 42,
    module: 12,
    question: "Prinsip pengendalian intern yang mengharuskan agar satu orang tidak menguasai seluruh aspek transaksi dari awal hingga akhir (misalnya, orang yang memegang kas tidak boleh merangkap sebagai pencatat akuntansi) disebut...",
    options: ["Otorisasi Transaksi", "Pemisahan Tugas (Segregation of Duties)", "Penggunaan Dokumen Bernomor Urut", "Pengecekan Independen"],
    correctAnswerIndex: 1,
    stage: 'basic',
  },
  {
    id: 43,
    module: 12,
    question: "Siklus transaksi dalam SIA yang mencakup kegiatan penjualan barang/jasa dan penerimaan kas dari pelanggan adalah...",
    options: ["Siklus Pendapatan (Revenue Cycle)", "Siklus Pengeluaran (Expenditure Cycle)", "Siklus Produksi (Production Cycle)", "Siklus Penggajian (Payroll Cycle)"],
    correctAnswerIndex: 0,
    stage: 'basic',
  },
  {
    id: 44,
    module: 12,
    question: "Dalam siklus pengeluaran, dokumen yang dibuat oleh departemen pembelian untuk memesan barang secara formal kepada pemasok disebut...",
    options: ["Pesanan Pembelian (Purchase Order)", "Permintaan Pembelian (Purchase Requisition)", "Laporan Penerimaan Barang", "Faktur (Invoice)"],
    correctAnswerIndex: 0,
    stage: 'basic',
  },
  {
    id: 45,
    module: 12,
    question: "Komponen pengendalian intern menurut COSO Framework yang menjadi fondasi bagi semua komponen lainnya, yang mencakup integritas, nilai etika, dan filosofi manajemen, adalah...",
    options: ["Penilaian Risiko (Risk Assessment)", "Aktivitas Pengendalian (Control Activities)", "Lingkungan Pengendalian (Control Environment)", "Pemantauan (Monitoring)"],
    correctAnswerIndex: 2,
    stage: 'basic',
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
  },
];