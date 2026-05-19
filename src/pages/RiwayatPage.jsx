import { formatRupiah } from '../data/data';

const statusColor = {
  'Menunggu Pembayaran': 'text-amber-400 bg-amber-400/10 border-amber-400/30',
  'Diproses': 'text-pubg-accent bg-pubg-accent/10 border-pubg-accent/30',
  'Selesai': 'text-pubg-green bg-pubg-green/10 border-pubg-green/30',
  'Dibatalkan': 'text-red-400 bg-red-400/10 border-red-400/30',
};

export default function RiwayatPage({ user, setCurrentPage, orders }) {
  if (!user) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="text-7xl mb-6">🔐</div>
          <h2 className="font-orbitron font-bold text-2xl text-white mb-3">Login Diperlukan</h2>
          <p className="text-gray-400 font-exo mb-8">Silakan login dulu untuk melihat riwayat order kamu.</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => setCurrentPage('login')} className="btn-primary px-8">Login</button>
            <button onClick={() => setCurrentPage('register')} className="btn-outline px-8">Daftar</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="badge bg-pubg-gold/10 text-pubg-gold border border-pubg-gold/30 mb-4">📋 Riwayat</span>
          <h1 className="section-title text-white">Riwayat <span className="gold-gradient-text">Order</span></h1>
          <p className="text-gray-400 font-exo mt-2">Pantau semua pesanan kamu di sini</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Order', value: orders.length, icon: '📦', color: 'text-white' },
            { label: 'Menunggu', value: orders.filter(o => o.status === 'Menunggu Pembayaran').length, icon: '⏳', color: 'text-amber-400' },
            { label: 'Diproses', value: orders.filter(o => o.status === 'Diproses').length, icon: '⚡', color: 'text-pubg-accent' },
            { label: 'Selesai', value: orders.filter(o => o.status === 'Selesai').length, icon: '✅', color: 'text-pubg-green' },
          ].map((s) => (
            <div key={s.label} className="card text-center">
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className={`font-orbitron font-bold text-2xl ${s.color}`}>{s.value}</div>
              <div className="text-gray-500 text-xs font-rajdhani mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Order List */}
        {orders.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-7xl mb-6">🎮</div>
            <h3 className="font-orbitron font-bold text-xl text-white mb-3">Belum ada order</h3>
            <p className="text-gray-400 font-exo mb-8">Yuk mulai tingkatkan rank PUBG Mobile kamu sekarang!</p>
            <div className="flex gap-3 justify-center flex-wrap">
              <button onClick={() => setCurrentPage('order')} className="btn-primary">Order Joki Rank</button>
              <button onClick={() => setCurrentPage('beli-uc')} className="btn-outline">Beli UC</button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.slice().reverse().map((order) => (
              <div key={order.id} className="card hover:border-pubg-gold/30 animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-pubg-gold/20 to-pubg-orange/10 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                      {order.jenis.includes('UC') ? '💎' : '🏆'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-orbitron font-bold text-white text-sm">{order.jenis}</p>
                        <span className={`badge border text-xs ${statusColor[order.status] || 'text-gray-400 bg-gray-400/10 border-gray-400/30'}`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-gray-400 font-exo text-sm mt-1">{order.detail}</p>
                      <div className="flex items-center gap-3 mt-2 flex-wrap">
                        <span className="text-xs font-rajdhani text-gray-500">#{order.id}</span>
                        <span className="text-xs text-gray-600">•</span>
                        <span className="text-xs font-rajdhani text-gray-500">{order.tanggal}</span>
                        <span className="text-xs text-gray-600">•</span>
                        <span className="text-xs font-rajdhani text-gray-500">{order.pembayaran}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <p className="font-orbitron font-bold text-pubg-gold text-lg">{formatRupiah(order.harga)}</p>
                    {order.status === 'Menunggu Pembayaran' && (
                      <button className="text-xs font-rajdhani font-semibold text-pubg-accent border border-pubg-accent/30 px-3 py-1.5 rounded-lg hover:bg-pubg-accent/10 transition-colors">
                        Konfirmasi Bayar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info */}
        {orders.length > 0 && (
          <div className="mt-8 bg-pubg-card/50 border border-pubg-border rounded-xl p-4 text-center">
            <p className="text-gray-400 font-exo text-sm">
              Butuh bantuan? Hubungi CS kami di{' '}
              <span className="text-pubg-gold font-rajdhani font-semibold">WhatsApp / Telegram / Discord</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
