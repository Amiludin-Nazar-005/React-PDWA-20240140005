// ==================== HARGA JOKI RANK ====================
export const rankList = [
  'Bronze',
  'Silver',
  'Gold',
  'Platinum',
  'Diamond',
  'Crown',
  'Ace',
  'Ace Master',
  'Ace Dominator',
  'Conqueror',
];

export const rankIcons = {
  Bronze: '🥉',
  Silver: '🥈',
  Gold: '🥇',
  Platinum: '💎',
  Diamond: '💠',
  Crown: '👑',
  Ace: '⚡',
  'Ace Master': '⚡',
  'Ace Dominator': '🔥',
  Conqueror: '🏆',
};

export const rankColors = {
  Bronze: 'from-amber-700 to-amber-900',
  Silver: 'from-gray-400 to-gray-600',
  Gold: 'from-yellow-400 to-yellow-600',
  Platinum: 'from-cyan-400 to-cyan-600',
  Diamond: 'from-blue-400 to-purple-600',
  Crown: 'from-purple-500 to-pink-600',
  Ace: 'from-red-500 to-red-700',
  'Ace Master': 'from-red-600 to-orange-600',
  'Ace Dominator': 'from-orange-500 to-red-800',
  Conqueror: 'from-yellow-400 to-orange-500',
};

// Harga Joki Solo (per rank naik 1 tier)
export const hargaSolo = [
  { from: 'Bronze', to: 'Silver', harga: 15000 },
  { from: 'Silver', to: 'Gold', harga: 20000 },
  { from: 'Gold', to: 'Platinum', harga: 30000 },
  { from: 'Platinum', to: 'Diamond', harga: 50000 },
  { from: 'Diamond', to: 'Crown', harga: 75000 },
  { from: 'Crown', to: 'Ace', harga: 120000 },
  { from: 'Ace', to: 'Ace Master', harga: 200000 },
  { from: 'Ace Master', to: 'Ace Dominator', harga: 350000 },
  { from: 'Ace Dominator', to: 'Conqueror', harga: 750000 },
];

// Harga Joki Duo (per rank naik 1 tier)
export const hargaDuo = [
  { from: 'Bronze', to: 'Silver', harga: 12000 },
  { from: 'Silver', to: 'Gold', harga: 18000 },
  { from: 'Gold', to: 'Platinum', harga: 25000 },
  { from: 'Platinum', to: 'Diamond', harga: 42000 },
  { from: 'Diamond', to: 'Crown', harga: 65000 },
  { from: 'Crown', to: 'Ace', harga: 100000 },
  { from: 'Ace', to: 'Ace Master', harga: 175000 },
  { from: 'Ace Master', to: 'Ace Dominator', harga: 300000 },
  { from: 'Ace Dominator', to: 'Conqueror', harga: 650000 },
];

// Harga Joki Squad (per rank naik 1 tier)
export const hargaSquad = [
  { from: 'Bronze', to: 'Silver', harga: 10000 },
  { from: 'Silver', to: 'Gold', harga: 15000 },
  { from: 'Gold', to: 'Platinum', harga: 22000 },
  { from: 'Platinum', to: 'Diamond', harga: 38000 },
  { from: 'Diamond', to: 'Crown', harga: 58000 },
  { from: 'Crown', to: 'Ace', harga: 90000 },
  { from: 'Ace', to: 'Ace Master', harga: 150000 },
  { from: 'Ace Master', to: 'Ace Dominator', harga: 275000 },
  { from: 'Ace Dominator', to: 'Conqueror', harga: 600000 },
];

// ==================== PAKET ULTIMATE LEGEND ====================
export const paketUltimateLegend = [
  {
    id: 'ult-1',
    nama: 'Ultimate Bronze → Ace',
    deskripsi: 'Joki dari Bronze sampai Ace di semua mode',
    mode: 'Solo + Duo + Squad',
    durasi: '7-14 hari',
    harga: 850000,
    badge: 'Best Value',
    badgeColor: 'bg-pubg-green text-black',
    features: [
      'Solo: Bronze → Ace',
      'Duo: Bronze → Ace',
      'Squad: Bronze → Ace',
      'Update progress real-time',
      'SS setiap rank naik',
      'Garansi 100%',
    ],
  },
  {
    id: 'ult-2',
    nama: 'Ultimate Legend — Conqueror',
    deskripsi: 'Paket lengkap sampai Conqueror, semua mode!',
    mode: 'Solo + Duo + Squad',
    durasi: '21-30 hari',
    harga: 2500000,
    badge: '🔥 TERPOPULER',
    badgeColor: 'bg-pubg-orange text-black',
    features: [
      'Solo: Sampai Conqueror',
      'Duo: Sampai Conqueror',
      'Squad: Sampai Conqueror',
      'Joki 24 jam nonstop',
      'SS + rekaman gameplay',
      'Top Global diusahakan',
      'Garansi penuh',
    ],
  },
  {
    id: 'ult-3',
    nama: 'Ultimate Conqueror Solo',
    deskripsi: 'Fokus mode Solo hingga Conqueror',
    mode: 'Solo Only',
    durasi: '14-21 hari',
    harga: 1200000,
    badge: 'Solo Special',
    badgeColor: 'bg-pubg-accent text-black',
    features: [
      'Solo: Dari rank apapun → Conqueror',
      'Joki berpengalaman',
      'SS setiap match',
      'Laporan harian',
      'Garansi rank terjaga',
    ],
  },
];

// ==================== PAKET UC ====================
export const paketUC = [
  { id: 'uc-1', jumlah: 60, harga: 15000, bonus: 0, populer: false },
  { id: 'uc-2', jumlah: 325, harga: 75000, bonus: 0, populer: false },
  { id: 'uc-3', jumlah: 660, harga: 145000, bonus: 0, populer: false },
  { id: 'uc-4', jumlah: 1500, harga: 310000, bonus: 150, populer: true },
  { id: 'uc-5', jumlah: 3000, harga: 600000, bonus: 350, populer: false },
  { id: 'uc-6', jumlah: 6000, harga: 1150000, bonus: 1000, populer: false },
];

// ==================== TESTIMONI ====================
export const testimoni = [
  {
    id: 1,
    nama: 'RekKiLLz_ID',
    rank: 'Conqueror',
    avatar: '🎮',
    pesan: 'Mantap banget! Dari Diamond ke Conqueror cuma 5 hari. Joki pro banget skillnya!',
    rating: 5,
    tanggal: '2 hari lalu',
  },
  {
    id: 2,
    nama: 'xXShadow_93',
    rank: 'Ace Master',
    avatar: '🔥',
    pesan: 'Amanah, fast respon, SS lengkap. Udah langganan sini 3 season berturut-turut!',
    rating: 5,
    tanggal: '1 minggu lalu',
  },
  {
    id: 3,
    nama: 'NightHawk_PUBG',
    rank: 'Ace Dominator',
    avatar: '⚡',
    pesan: 'Harga reasonable, hasil oke. Squad rank bareng temen semua naik ke Ace Dominator.',
    rating: 5,
    tanggal: '2 minggu lalu',
  },
  {
    id: 4,
    nama: 'MissDrop_Queen',
    rank: 'Crown',
    avatar: '👑',
    pesan: 'Pertama kali joki disini, awalnya ragu. Ternyata aman dan akun tetap terjaga!',
    rating: 4,
    tanggal: '3 minggu lalu',
  },
];

// ==================== METODE PEMBAYARAN ====================
export const metodePembayaran = [
  { id: 'gopay', nama: 'GoPay', icon: '💚', fee: 0 },
  { id: 'ovo', nama: 'OVO', icon: '💜', fee: 0 },
  { id: 'dana', nama: 'DANA', icon: '💙', fee: 0 },
  { id: 'bca', nama: 'BCA Transfer', icon: '🏦', fee: 0 },
  { id: 'mandiri', nama: 'Mandiri', icon: '🏦', fee: 0 },
  { id: 'qris', nama: 'QRIS', icon: '📱', fee: 0 },
];

// Format rupiah
export const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);
};
