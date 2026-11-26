// Data contoh keluarga Santoso, Jakarta — satu rumah tangga dengan dua
// penghasilan. Semua angka dalam rupiah (IDR). Data ini yang ditampilkan
// saat pertama kali situs dibuka; pengguna bisa menambah pengeluarannya
// sendiri lewat formulir, dan perubahannya tersimpan di localStorage.

export const HOUSEHOLD = {
  name: 'Keluarga Santoso',
  city: 'Jakarta Timur',
  members: 4,
  month: '2026-11',
  monthLabel: 'November 2026',
};

export const INCOME = [
  { source: 'Gaji Ayah — staf gudang', amount: 12500000 },
  { source: 'Gaji Ibu — guru honorer', amount: 4500000 },
  { source: 'Usaha katering Ibu (sampingan)', amount: 1500000 },
];

export const CATEGORIES = [
  { id: 'belanja', label: 'Belanja Harian', icon: '🛒', color: '#2f9e6e', budget: 3500000 },
  { id: 'makan', label: 'Makan & Jajan', icon: '🍜', color: '#e07b39', budget: 2000000 },
  { id: 'listrik', label: 'Listrik, Air & Internet', icon: '💡', color: '#e5b93c', budget: 1200000 },
  { id: 'transport', label: 'Transportasi', icon: '🚌', color: '#4a7ec2', budget: 1500000 },
  { id: 'pendidikan', label: 'Pendidikan Anak', icon: '🎒', color: '#7a5fc0', budget: 2500000 },
  { id: 'hiburan', label: 'Hiburan & Rekreasi', icon: '🎬', color: '#d45d8a', budget: 800000 },
  { id: 'kesehatan', label: 'Kesehatan', icon: '💊', color: '#3aa6a0', budget: 600000 },
  { id: 'tabungan', label: 'Tabungan & Dana Darurat', icon: '🏦', color: '#5b8c5a', budget: 4000000 },
];

export const GOALS = [
  { id: 'darurat', name: 'Dana Darurat', target: 15000000, saved: 9250000, note: 'Target 6x pengeluaran bulanan' },
  { id: 'liburan', name: 'Liburan Keluarga ke Bandung', target: 5000000, saved: 3400000, note: 'Berangkat akhir Desember 2026' },
  { id: 'laptop', name: 'Laptop Baru untuk Anak', target: 8000000, saved: 2150000, note: 'Untuk tugas sekolah & belajar coding' },
  { id: 'dapur', name: 'Renovasi Dapur', target: 12000000, saved: 4800000, note: 'Ganti kompor & meja dapur' },
];

// Ringkasan bulanan Juni–November 2026 untuk grafik tren.
export const MONTHLY = [
  { month: '2026-06', label: 'Jun', income: 18500000, spent: 12840000 },
  { month: '2026-07', label: 'Jul', income: 18500000, spent: 14120000 },
  { month: '2026-08', label: 'Agu', income: 19200000, spent: 13650000 },
  { month: '2026-09', label: 'Sep', income: 18500000, spent: 12980000 },
  { month: '2026-10', label: 'Okt', income: 18500000, spent: 14760000 },
  { month: '2026-11', label: 'Nov', income: 18500000, spent: 10485000 },
];

export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'Gaji Ayah masuk', category: 'income', amount: 12500000 },
  { id: 't02', date: '2026-11-01', desc: 'Belanja mingguan — Pasar Kramat Jati', category: 'belanja', amount: 486000 },
  { id: 't03', date: '2026-11-02', desc: 'Token listrik 200 kWh', category: 'listrik', amount: 312000 },
  { id: 't04', date: '2026-11-02', desc: 'Bensin motor (Pertalite)', category: 'transport', amount: 100000 },
  { id: 't05', date: '2026-11-03', desc: 'SPP sekolah anak pertama', category: 'pendidikan', amount: 850000 },
  { id: 't06', date: '2026-11-03', desc: 'Makan siang keluarga — warteg', category: 'makan', amount: 68000 },
  { id: 't07', date: '2026-11-04', desc: 'Gaji Ibu masuk', category: 'income', amount: 4500000 },
  { id: 't08', date: '2026-11-05', desc: 'Belanja bulanan — supermarket', category: 'belanja', amount: 1245000 },
  { id: 't09', date: '2026-11-06', desc: 'Paket internet rumah 50 Mbps', category: 'listrik', amount: 299000 },
  { id: 't10', date: '2026-11-07', desc: 'Ojek online — antar anak les', category: 'transport', amount: 54000 },
  { id: 't11', date: '2026-11-08', desc: 'Nonton bioskop keluarga (4 tiket)', category: 'hiburan', amount: 180000 },
  { id: 't12', date: '2026-11-09', desc: 'Beli obat & vitamin di apotek', category: 'kesehatan', amount: 145000 },
  { id: 't13', date: '2026-11-10', desc: 'Transfer ke tabungan dana darurat', category: 'tabungan', amount: 2000000 },
  { id: 't14', date: '2026-11-11', desc: 'Belanja mingguan — sayur & lauk', category: 'belanja', amount: 412000 },
  { id: 't15', date: '2026-11-12', desc: 'Les matematika anak', category: 'pendidikan', amount: 400000 },
  { id: 't16', date: '2026-11-13', desc: 'Makan malam — ayam geprek', category: 'makan', amount: 96000 },
  { id: 't17', date: '2026-11-14', desc: 'Cuci motor & ganti oli', category: 'transport', amount: 135000 },
  { id: 't18', date: '2026-11-15', desc: 'Tagihan air PDAM', category: 'listrik', amount: 187000 },
  { id: 't19', date: '2026-11-16', desc: 'Katering Ibu — pemasukan sampingan', category: 'income', amount: 1500000 },
  { id: 't20', date: '2026-11-17', desc: 'Buku & alat tulis anak', category: 'pendidikan', amount: 235000 },
  { id: 't21', date: '2026-11-18', desc: 'Belanja mingguan — buah & susu', category: 'belanja', amount: 368000 },
  { id: 't22', date: '2026-11-19', desc: 'Langganan streaming film', category: 'hiburan', amount: 59000 },
  { id: 't23', date: '2026-11-20', desc: 'Transfer ke tabungan liburan', category: 'tabungan', amount: 1000000 },
  { id: 't24', date: '2026-11-21', desc: 'Makan siang — soto & es teh', category: 'makan', amount: 74000 },
  { id: 't25', date: '2026-11-22', desc: 'Bensin motor (Pertalite)', category: 'transport', amount: 100000 },
  { id: 't26', date: '2026-11-23', desc: 'Periksa gigi anak ke puskesmas', category: 'kesehatan', amount: 85000 },
  { id: 't27', date: '2026-11-24', desc: 'Belanja mingguan — daging & telur', category: 'belanja', amount: 445000 },
  { id: 't28', date: '2026-11-25', desc: 'Jajan anak sekolah (seminggu)', category: 'makan', amount: 150000 },
  { id: 't29', date: '2026-11-26', desc: 'Transfer ke tabungan renovasi dapur', category: 'tabungan', amount: 1000000 },
];
