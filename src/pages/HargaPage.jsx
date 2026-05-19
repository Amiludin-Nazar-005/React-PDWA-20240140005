import { useState } from 'react';
import {
  hargaSolo, hargaDuo, hargaSquad, paketUltimateLegend,
  rankIcons, rankColors, formatRupiah
} from '../data/data';

const modeData = [
  { key: 'solo', label: 'Solo', icon: '🧍', data: hargaSolo, desc: 'Main sendiri, full fokus' },
  { key: 'duo', label: 'Duo', icon: '👥', data: hargaDuo, desc: 'Berdua lebih hemat' },
  { key: 'squad', label: 'Squad', icon: '👨‍👩‍👧‍👦', data: hargaSquad, desc: 'Rombongan, harga spesial' },
];

export default function HargaPage({ setCurrentPage, user, showToast }) {
  const [activeMode, setActiveMode] = useState('solo');
  const activeData = modeData.find((m) => m.key === activeMode);

  const handleOrderClick = (item, mode) => {
    if (!user) {
      showToast('Silakan login dulu untuk order!', 'info');
      setCurrentPage('login');
      return;
    }
    setCurrentPage('order');
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="badge bg-pubg-gold/10 text-pubg-gold border border-pubg-gold/30 mb-4">
            💰 Daftar Harga
          </span>
          <h1 className="section-title gold-gradient-text">Harga Joki Rank</h1>
          <p className="text-gray-400 font-exo mt-2 max-w-xl mx-auto">
            Harga transparan, tidak ada biaya tersembunyi. Pilih mode sesuai kebutuhan kamu.
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {modeData.map((m) => (
            <button
              key={m.key}
              onClick={() => setActiveMode(m.key)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-rajdhani font-bold text-base transition-all duration-300
                ${activeMode === m.key
                  ? 'bg-gradient-to-r from-pubg-gold to-pubg-orange text-black shadow-[0_0_20px_rgba(245,166,35,0.4)]'
                  : 'bg-pubg-card border border-pubg-border text-gray-400 hover:border-pubg-gold/40 hover:text-white'
                }`}
            >
              <span className="text-xl">{m.icon}</span>
              {m.label}
            </button>
          ))}
        </div>

        {/* Mode Description */}
        <p className="text-center text-pubg-gold font-rajdhani font-semibold mb-8">
          {activeData.icon} Mode {activeData.label} — {activeData.desc}
        </p>

        {/* Rank Table */}
        <div className="card overflow-hidden p-0 mb-16">
          {/* Table Header */}
          <div className="grid grid-cols-4 bg-pubg-darker px-6 py-3 border-b border-pubg-border">
            {['Rank Asal', 'Target Rank', 'Harga', 'Aksi'].map((h) => (
              <div key={h} className="font-orbitron text-xs font-bold text-gray-400 uppercase tracking-wider text-center">
                {h}
              </div>
            ))}
          </div>

          {activeData.data.map((item, idx) => (
            <div
              key={idx}
              className={`grid grid-cols-4 px-6 py-5 border-b border-pubg-border/50 items-center
                hover:bg-pubg-gold/5 transition-colors group
                ${idx === activeData.data.length - 1 ? 'border-b-0' : ''}`}
            >
              {/* From */}
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">{rankIcons[item.from]}</span>
                <div>
                  <p className="font-rajdhani font-bold text-white text-sm">{item.from}</p>
                  <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${rankColors[item.from]} mt-1`} />
                </div>
              </div>

              {/* To */}
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl">{rankIcons[item.to]}</span>
                <div>
                  <p className="font-rajdhani font-bold text-white text-sm">{item.to}</p>
                  <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${rankColors[item.to]} mt-1`} />
                </div>
              </div>

              {/* Harga */}
              <div className="text-center">
                <p className="font-orbitron font-bold text-pubg-gold text-lg">{formatRupiah(item.harga)}</p>
                <p className="text-gray-500 text-xs font-rajdhani mt-0.5">per tier</p>
              </div>

              {/* Action */}
              <div className="flex justify-center">
                <button
                  onClick={() => handleOrderClick(item, activeMode)}
                  className="btn-primary text-xs py-2 px-4 opacity-80 group-hover:opacity-100"
                >
                  Order
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Ultimate Legend */}
        <div className="mb-8">
          <div className="text-center mb-10">
            <span className="badge bg-pubg-orange/20 text-pubg-orange border border-pubg-orange/40 mb-4">
              🔥 Paket Eksklusif
            </span>
            <h2 className="section-title text-white">
              Ultimate <span className="gold-gradient-text">Legend</span>
            </h2>
            <p className="text-gray-400 font-exo mt-2">Paket all-in-one terlengkap untuk pemain serius</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {paketUltimateLegend.map((paket, idx) => (
              <div
                key={paket.id}
                className={`tier-card border-pubg-border hover:border-pubg-gold/50
                  ${idx === 1 ? 'border-pubg-gold/40 shadow-[0_0_30px_rgba(245,166,35,0.15)]' : ''}`}
              >
                {/* Badge */}
                <div className="flex justify-between items-start mb-4">
                  <span className={`badge text-xs ${paket.badgeColor}`}>
                    {paket.badge}
                  </span>
                  {idx === 1 && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pubg-gold to-pubg-orange text-black text-xs font-orbitron font-bold px-4 py-1 rounded-full">
                      ⭐ RECOMMENDED
                    </div>
                  )}
                </div>

                <h3 className="font-orbitron font-bold text-white text-base mb-1">{paket.nama}</h3>
                <p className="text-gray-400 font-exo text-sm mb-3">{paket.deskripsi}</p>

                <div className="flex gap-2 flex-wrap mb-4">
                  <span className="badge bg-pubg-dark text-gray-300 border border-pubg-border">{paket.mode}</span>
                  <span className="badge bg-pubg-dark text-gray-300 border border-pubg-border">⏱ {paket.durasi}</span>
                </div>

                <div className="space-y-2 mb-6">
                  {paket.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm font-rajdhani text-gray-300">
                      <span className="text-pubg-green text-xs">✓</span>
                      {f}
                    </div>
                  ))}
                </div>

                <div className="border-t border-pubg-border pt-4 flex items-center justify-between">
                  <div>
                    <p className="font-orbitron font-black text-2xl text-pubg-gold">{formatRupiah(paket.harga)}</p>
                    <p className="text-gray-500 text-xs font-rajdhani">paket lengkap</p>
                  </div>
                  <button
                    onClick={() => handleOrderClick(paket, 'ultimate')}
                    className="btn-primary text-sm py-2 px-5"
                  >
                    Pilih
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
          {[
            { icon: '💳', title: 'Pembayaran Mudah', desc: 'GoPay, OVO, DANA, Transfer Bank, QRIS' },
            { icon: '🔄', title: 'Garansi Rank', desc: 'Rank turun dalam 3 hari? Kami boost ulang gratis' },
            { icon: '📞', title: 'Konsultasi Gratis', desc: 'Tanya dulu, bayar kemudian. CS kami siap bantu' },
          ].map((i) => (
            <div key={i.title} className="bg-pubg-card/50 border border-pubg-border rounded-xl p-4 flex items-start gap-3">
              <span className="text-3xl flex-shrink-0">{i.icon}</span>
              <div>
                <p className="font-rajdhani font-bold text-white text-sm">{i.title}</p>
                <p className="text-gray-400 font-exo text-xs mt-1">{i.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
