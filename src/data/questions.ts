export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  module: number;
}
export const quizQuestions: Question[] = [
  // Modul 1
  {
    id: 1,
    module: 1,
    question: "Proses mengidentifikasi, mengukur, dan melaporkan informasi ekonomi untuk memungkinkan adanya penilaian dan keputusan yang jelas bagi pemakai informasi disebut...",
    options: ["Pembukuan", "Manajemen Keuangan", "Akuntansi", "Perpajakan"],
    correctAnswerIndex: 2,
  },
  {
    id: 2,
    module: 1,
    question: "Pihak eksternal utama yang menggunakan informasi akuntansi untuk mengambil keputusan kredit adalah...",
    options: ["Manajer Pemasaran", "Kreditor", "Serikat Pekerja", "Karyawan"],
    correctAnswerIndex: 1,
  },
  {
    id: 3,
    module: 1,
    question: "Prinsip akuntansi yang menyatakan bahwa aset harus dicatat berdasarkan biaya perolehannya (harga saat transaksi terjadi) adalah...",
    options: ["Prinsip Entitas Ekonomi", "Prinsip Pengakuan Pendapatan", "Prinsip Biaya Historis (Historical Cost Principle)", "Prinsip Konsistensi"],
    correctAnswerIndex: 2,
  },
  // Modul 2
  {
    id: 4,
    module: 2,
    question: "Persamaan dasar akuntansi yang paling tepat adalah...",
    options: ["Aset = Modal - Liabilitas", "Aset = Liabilitas + Ekuitas", "Liabilitas = Aset + Ekuitas", "Aset = Pendapatan - Beban"],
    correctAnswerIndex: 1,
  },
  {
    id: 5,
    module: 2,
    question: "Sebuah perusahaan membayar sewa kantor untuk 1 tahun ke depan senilai Rp12.000.000. Jurnal untuk mencatat transaksi ini adalah...",
    options: ["(Dr) Beban Sewa Rp12.000.000, (Cr) Kas Rp12.000.000", "(Dr) Sewa Dibayar di Muka Rp12.000.000, (Cr) Kas Rp12.000.000", "(Dr) Kas Rp12.000.000, (Cr) Pendapatan Sewa Rp12.000.000", "(Dr) Beban Sewa Rp12.000.000, (Cr) Utang Sewa Rp12.000.000"],
    correctAnswerIndex: 1,
  },
  {
    id: 6,
    module: 2,
    question: "Akun manakah di bawah ini yang memiliki saldo normal di sisi Kredit?",
    options: ["Kas", "Piutang Usaha", "Pendapatan Jasa", "Beban Gaji"],
    correctAnswerIndex: 2,
  },
  {
    id: 7,
    module: 2,
    question: "Proses memindahkan ayat jurnal dari jurnal umum ke buku besar disebut...",
    options: ["Menjurnal", "Posting", "Meringkas", "Menganalisis"],
    correctAnswerIndex: 1,
  },
  // Modul 3
  {
    id: 8,
    module: 3,
    question: "Tujuan utama dibuatnya Neraca Saldo Setelah Penyesuaian (Adjusted Trial Balance) adalah...",
    options: ["Untuk menutup akun-akun nominal", "Untuk memastikan semua transaksi sudah dicatat", "Untuk memverifikasi bahwa total debit sama dengan total kredit setelah jurnal penyesuaian diposting", "Untuk menyiapkan jurnal pembalik"],
    correctAnswerIndex: 2,
  },
  {
    id: 9,
    module: 3,
    question: "Akun-akun yang ditutup pada akhir periode akuntansi melalui jurnal penutup adalah...",
    options: ["Aset, Liabilitas, dan Ekuitas", "Pendapatan, Beban, dan Prive (Penarikan)", "Hanya akun Pendapatan dan Beban", "Semua akun yang ada di neraca lajur"],
    correctAnswerIndex: 1,
  },
  {
    id: 10,
    module: 3,
    question: "Jika dalam neraca saldo, akun Perlengkapan menunjukkan saldo Rp5.000.000, dan pada akhir periode sisa perlengkapan yang ada adalah Rp2.000.000, maka ayat jurnal penyesuaiannya adalah...",
    options: ["(Dr) Perlengkapan Rp3.000.000, (Cr) Beban Perlengkapan Rp3.000.000", "(Dr) Beban Perlengkapan Rp2.000.000, (Cr) Perlengkapan Rp2.000.000", "(Dr) Beban Perlengkapan Rp3.000.000, (Cr) Perlengkapan Rp3.000.000", "(Dr) Perlengkapan Rp2.000.000, (Cr) Beban Perlengkapan Rp2.000.000"],
    correctAnswerIndex: 2,
  },
  {
    id: 11,
    module: 3,
    question: "Neraca Saldo Setelah Penutupan (Post-Closing Trial Balance) hanya akan berisi akun-akun...",
    options: ["Nominal", "Pendapatan dan Beban", "Riil (Aset, Liabilitas, dan Ekuitas)", "Ikhtisar Laba/Rugi"],
    correctAnswerIndex: 2,
  },
  // Modul 4
  {
    id: 12,
    module: 4,
    question: "Laporan keuangan yang menyajikan informasi mengenai aset, liabilitas, dan ekuitas perusahaan pada suatu tanggal tertentu disebut...",
    options: ["Laporan Laba Rugi", "Laporan Arus Kas", "Laporan Posisi Keuangan (Neraca)", "Laporan Perubahan Ekuitas"],
    correctAnswerIndex: 2,
  },
  {
    id: 13,
    module: 4,
    question: "Dalam Laporan Laba Rugi, selisih antara Penjualan Bersih dengan Harga Pokok Penjualan (HPP) disebut...",
    options: ["Laba Usaha", "Laba Bersih", "Laba Kotor", "Pendapatan Operasional"],
    correctAnswerIndex: 2,
  },
  {
    id: 14,
    module: 4,
    question: "Laporan yang menjelaskan perubahan modal pemilik selama satu periode akuntansi (modal awal, laba/rugi bersih, penarikan, dan modal akhir) adalah...",
    options: ["Laporan Arus Kas", "Neraca", "Laporan Laba Rugi", "Laporan Perubahan Ekuitas"],
    correctAnswerIndex: 3,
  },
  {
    id: 15,
    module: 4,
    question: "Aktivitas penerimaan kas dari pelanggan dan pembayaran kas kepada pemasok dalam Laporan Arus Kas diklasifikasikan sebagai aktivitas...",
    options: ["Operasi", "Investasi", "Pendanaan", "Non-Kas"],
    correctAnswerIndex: 0,
  },
  // Modul 5
  {
    id: 16,
    module: 5,
    question: "Syarat pembayaran 2/10, n/30 berarti...",
    options: ["Pembeli akan mendapat diskon 2% jika membayar dalam 30 hari.", "Pembeli akan mendapat diskon 2% jika membayar dalam 10 hari, atau membayar penuh dalam 30 hari.", "Pembeli harus membayar 2% di muka dan sisanya dalam 10 hingga 30 hari.", "Penjual akan memberi diskon 10% jika dibayar dalam 2 hari."],
    correctAnswerIndex: 1,
  },
  {
    id: 17,
    module: 5,
    question: "Jurnal khusus yang digunakan untuk mencatat semua transaksi penjualan barang dagang secara kredit adalah...",
    options: ["Jurnal Penerimaan Kas", "Jurnal Pengeluaran Kas", "Jurnal Penjualan", "Jurnal Pembelian"],
    correctAnswerIndex: 2,
  },
  {
    id: 18,
    module: 5,
    question: "Sebuah perusahaan dagang membeli barang seharga Rp10.000.000 dengan syarat FOB Shipping Point. Biaya angkut sebesar Rp500.000 dibayar oleh penjual namun menjadi tanggungan pembeli. Jurnal yang dibuat oleh pembeli adalah...",
    options: ["(Dr) Pembelian Rp10.000.000, (Cr) Utang Dagang Rp10.000.000", "(Dr) Pembelian Rp10.000.000, (Dr) Beban Angkut Pembelian Rp500.000, (Cr) Utang Dagang Rp10.500.000", "(Dr) Pembelian Rp10.500.000, (Cr) Utang Dagang Rp10.500.000", "(Dr) Pembelian Rp10.000.000, (Cr) Kas Rp500.000, (Cr) Utang Dagang Rp9.500.000"],
    correctAnswerIndex: 1,
  },
  {
    id: 19,
    module: 5,
    question: "Dalam sistem persediaan perpetual, jurnal untuk mencatat penjualan barang dagang secara kredit akan terdiri dari dua pasang ayat jurnal, yaitu untuk mencatat piutang dan...",
    options: ["Mencatat Harga Pokok Penjualan (HPP) dan mengurangi Persediaan", "Mencatat diskon penjualan", "Mencatat penerimaan kas", "Mencatat retur penjualan"],
    correctAnswerIndex: 0,
  },
  // Modul 6
  {
    id: 20,
    module: 6,
    question: "Salah satu karakteristik utama dari persekutuan (firma) adalah...",
    options: ["Tanggung jawab tidak terbatas (unlimited liability) bagi sekutu umum", "Adanya saham yang dapat diperjualbelikan", "Pajak berganda (pada laba entitas dan dividen)", "Umur yang tidak terbatas (unlimited life)"],
    correctAnswerIndex: 0,
  },
  {
    id: 21,
    module: 6,
    question: "A dan B membentuk persekutuan. A menyetor kas Rp100 juta dan B menyetor tanah dengan nilai wajar Rp150 juta. Jurnal untuk mencatat pembentukan persekutuan adalah...",
    options: ["(Dr) Kas Rp100.000.000, (Dr) Aset Tetap Rp150.000.000, (Cr) Modal Persekutuan Rp250.000.000", "(Dr) Kas Rp250.000.000, (Cr) Modal A Rp100.000.000, (Cr) Modal B Rp150.000.000", "(Dr) Kas Rp100.000.000, (Dr) Tanah Rp150.000.000, (Cr) Modal A Rp100.000.000, (Cr) Modal B Rp150.000.000", "(Dr) Modal A Rp100.000.000, (Dr) Modal B Rp150.000.000, (Cr) Kas Rp250.000.000"],
    correctAnswerIndex: 2,
  },
  {
    id: 22,
    module: 6,
    question: "Jika perjanjian persekutuan tidak menyebutkan rasio pembagian laba/rugi, maka laba/rugi akan dibagi...",
    options: ["Berdasarkan rasio modal awal", "Berdasarkan rasio modal akhir", "Sama rata di antara para sekutu", "Berdasarkan kontribusi waktu kerja"],
    correctAnswerIndex: 2,
  },
  {
    id: 23,
    module: 6,
    question: "Proses berakhirnya persekutuan, di mana aset-aset non-kas dijual, utang dibayar, dan sisa kas dibagikan kepada sekutu disebut...",
    options: ["Pembentukan", "Revaluasi", "Likuidasi", "Reorganisasi"],
    correctAnswerIndex: 2,
  },
  // Modul 7
  {
    id: 24,
    module: 7,
    question: "Keuntungan utama dari bentuk badan usaha Perseroan Terbatas (PT) dibandingkan persekutuan adalah...",
    options: ["Tanggung jawab terbatas (limited liability) bagi pemegang saham", "Mudah didirikan", "Tidak ada pemisahan antara pemilik dan manajemen", "Tidak dikenakan pajak penghasilan badan"],
    correctAnswerIndex: 0,
  },
  {
    id: 25,
    module: 7,
    question: "PT Jaya menerbitkan 1.000 lembar saham biasa (nilai nominal Rp10.000 per lembar) dengan harga kurs 105 (Rp10.500 per lembar). Jurnal untuk mencatat transaksi ini adalah...",
    options: ["(Dr) Kas Rp10.500.000, (Cr) Modal Saham Biasa Rp10.500.000", "(Dr) Kas Rp10.500.000, (Cr) Modal Saham Biasa Rp10.000.000, (Cr) Agio Saham Biasa Rp500.000", "(Dr) Kas Rp10.000.000, (Dr) Disagio Saham Biasa Rp500.000, (Cr) Modal Saham Biasa Rp10.500.000", "(Dr) Modal Saham Biasa Rp10.000.000, (Dr) Agio Saham Biasa Rp500.000, (Cr) Kas Rp10.500.000"],
    correctAnswerIndex: 1,
  },
  {
    id: 26,
    module: 7,
    question: "Saham yang telah diterbitkan oleh perusahaan dan kemudian dibeli kembali oleh perusahaan itu sendiri disebut...",
    options: ["Saham Preferen", "Saham Treasuri (Treasury Stock)", "Saham Bonus", "Saham Dipesan"],
    correctAnswerIndex: 1,
  },
  {
    id: 27,
    module: 7,
    question: "Jenis saham yang memberikan hak prioritas kepada pemiliknya dalam pembagian dividen dan pembagian aset saat likuidasi adalah...",
    options: ["Saham Biasa", "Saham Preferen", "Saham Treasuri", "Opsi Saham"],
    correctAnswerIndex: 1,
  },
  // Modul 8
  {
    id: 28,
    module: 8,
    question: "Kumpulan laba bersih perusahaan yang tidak dibagikan kepada pemegang saham sebagai dividen disebut...",
    options: ["Modal Disetor", "Agio Saham", "Laba Ditahan (Retained Earnings)", "Modal Kerja"],
    correctAnswerIndex: 2,
  },
  {
    id: 29,
    module: 8,
    question: "Terdapat tiga tanggal penting dalam pembagian dividen kas, yaitu...",
    options: ["Tanggal Pengumuman, Tanggal Pencatatan, Tanggal Pembayaran", "Tanggal Pengumuman, Tanggal Pencatatan, Tanggal Pembayaran", "Tanggal RUPS, Tanggal Pengumuman, Tanggal Pembayaran", "Tanggal Pencatatan, Tanggal Pembayaran, Tanggal Pelaporan"],
    correctAnswerIndex: 0, // Both A and B are identical, choosing A
  },
  {
    id: 30,
    module: 8,
    question: "Pembagian dividen dalam bentuk saham (dividen saham) akan...",
    options: ["Mengurangi total ekuitas", "Menambah total liabilitas", "Tidak mengubah total ekuitas, hanya memindahkan saldo dari Laba Ditahan ke Modal Saham", "Menambah total aset"],
    correctAnswerIndex: 2,
  },
  // Modul 9
  {
    id: 31,
    module: 9,
    question: "Utang yang diharapkan akan dilunasi dalam jangka waktu lebih dari satu tahun atau satu siklus operasi normal perusahaan disebut...",
    options: ["Utang Lancar", "Utang Jangka Panjang", "Ekuitas", "Utang Gaji"],
    correctAnswerIndex: 1,
  },
  {
    id: 32,
    module: 9,
    question: "Jika obligasi dijual dengan harga di atas nilai nominalnya, selisihnya disebut...",
    options: ["Premium (Agio Obligasi)", "Diskon (Disagio Obligasi)", "Bunga Obligasi", "Nilai Residu"],
    correctAnswerIndex: 0,
  },
  {
    id: 33,
    module: 9,
    question: "Investasi dalam saham perusahaan lain yang kepemilikannya kurang dari 20% dan bertujuan untuk diperdagangkan (trading) dicatat menggunakan metode...",
    options: ["Biaya (Cost Method)", "Nilai Wajar (Fair Value Method)", "Ekuitas (Equity Method)", "Konsolidasi"],
    correctAnswerIndex: 1,
  },
  // Modul 10
  {
    id: 34,
    module: 10,
    question: "Sistem perhitungan biaya (costing) yang digunakan oleh perusahaan yang memproduksi produk unik, berbeda, atau berdasarkan pesanan khusus pelanggan adalah...",
    options: ["Job Order Costing (Biaya Pesanan)", "Process Costing (Biaya Proses)", "Activity Based Costing (ABC)", "Standard Costing"],
    correctAnswerIndex: 0,
  },
  {
    id: 35,
    module: 10,
    question: "Tiga komponen utama biaya produksi (biaya manufaktur) adalah...",
    options: ["Bahan Baku Langsung, Tenaga Kerja Langsung, dan Overhead Pabrik", "Biaya Pemasaran, Biaya Administrasi, dan Biaya Penjualan", "Bahan Baku, Tenaga Kerja, dan Laba", "Biaya Tetap, Biaya Variabel, dan Biaya Semi-Variabel"],
    correctAnswerIndex: 0,
  },
  {
    id: 36,
    module: 10,
    question: "Dokumen utama yang digunakan dalam Job Order Costing untuk mengakumulasi biaya bahan baku langsung, tenaga kerja langsung, dan overhead pabrik yang dibebankan ke suatu pesanan adalah...",
    options: ["Faktur Pembelian", "Kartu Biaya Pesanan (Job Cost Sheet)", "Kartu Jam Kerja", "Laporan Laba Rugi"],
    correctAnswerIndex: 1,
  },
  // Modul 11
  {
    id: 37,
    module: 11,
    question: "Sistem perhitungan biaya (costing) yang paling cocok untuk perusahaan yang memproduksi produk massal, homogen, dan melalui serangkaian proses berkelanjutan (seperti pabrik semen atau kilang minyak) adalah...",
    options: ["Job Order Costing (Biaya Pesanan)", "Process Costing (Biaya Proses)", "Operation Costing", "Target Costing"],
    correctAnswerIndex: 1,
  },
  {
    id: 38,
    module: 11,
    question: "Dalam process costing, biaya per unit dihitung dengan cara...",
    options: ["Total biaya produksi dibagi jumlah pesanan", "Total biaya produksi dalam satu departemen dibagi dengan unit ekuivalen", "Total biaya bahan baku dibagi total jam kerja", "Total overhead pabrik dibagi total unit yang selesai"],
    correctAnswerIndex: 1,
  },
  {
    id: 39,
    module: 11,
    question: "Unit ekuivalen adalah...",
    options: ["Jumlah unit yang selesai dan ditransfer keluar", "Jumlah unit yang masih dalam proses akhir", "Ukuran yang menyatakan jumlah unit selesai (100%) yang setara dengan unit yang telah diproses sebagian", "Jumlah unit yang rusak dalam proses"],
    correctAnswerIndex: 2,
  },
  // Modul 12
  {
    id: 40,
    module: 12,
    question: "Suatu sistem yang terdiri dari manusia, prosedur, dan sumber daya (termasuk teknologi) yang dirancang untuk mengumpulkan, mencatat, memproses, dan melaporkan informasi keuangan disebut...",
    options: ["Sistem Pengendalian Intern", "Sistem Informasi Akuntansi (SIA)", "Sistem Manajemen Basis Data", "Sistem Perencanaan Sumber Daya Perusahaan (ERP)"],
    correctAnswerIndex: 1,
  },
  {
    id: 41,
    module: 12,
    question: "Tujuan utama dari pengendalian intern (internal control) adalah, kecuali...",
    options: ["Menjaga keamanan aset perusahaan", "Mendorong efisiensi operasional", "Memastikan kepatuhan terhadap hukum dan peraturan", "Menjamin perusahaan pasti mendapatkan laba maksimum"],
    correctAnswerIndex: 3,
  },
  {
    id: 42,
    module: 12,
    question: "Prinsip pengendalian intern yang mengharuskan agar satu orang tidak menguasai seluruh aspek transaksi dari awal hingga akhir (misalnya, orang yang memegang kas tidak boleh merangkap sebagai pencatat akuntansi) disebut...",
    options: ["Otorisasi Transaksi", "Pemisahan Tugas (Segregation of Duties)", "Penggunaan Dokumen Bernomor Urut", "Pengecekan Independen"],
    correctAnswerIndex: 1,
  },
  {
    id: 43,
    module: 12,
    question: "Siklus transaksi dalam SIA yang mencakup kegiatan penjualan barang/jasa dan penerimaan kas dari pelanggan adalah...",
    options: ["Siklus Pendapatan (Revenue Cycle)", "Siklus Pengeluaran (Expenditure Cycle)", "Siklus Produksi (Production Cycle)", "Siklus Penggajian (Payroll Cycle)"],
    correctAnswerIndex: 0,
  },
  {
    id: 44,
    module: 12,
    question: "Dalam siklus pengeluaran, dokumen yang dibuat oleh departemen pembelian untuk memesan barang secara formal kepada pemasok disebut...",
    options: ["Pesanan Pembelian (Purchase Order)", "Permintaan Pembelian (Purchase Requisition)", "Laporan Penerimaan Barang", "Faktur (Invoice)"],
    correctAnswerIndex: 0,
  },
  {
    id: 45,
    module: 12,
    question: "Komponen pengendalian intern menurut COSO Framework yang menjadi fondasi bagi semua komponen lainnya, yang mencakup integritas, nilai etika, dan filosofi manajemen, adalah...",
    options: ["Penilaian Risiko (Risk Assessment)", "Aktivitas Pengendalian (Control Activities)", "Lingkungan Pengendalian (Control Environment)", "Pemantauan (Monitoring)"],
    correctAnswerIndex: 2,
  },
];