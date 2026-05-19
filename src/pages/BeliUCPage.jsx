import { useState } from 'react';
import { paketUC, metodePembayaran, formatRupiah } from '../data/data';

export default function BeliUCPage({ user, setCurrentPage, showToast, addOrder }) {
  const [selectedUC, setSelectedUC] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [idPubg, setIdPubg] = useState('');
  const [step, setStep] = useState(1); // 1: pilih, 2: detail, 3: sukses
  const [loading, setLoading] = useState(false);

  const handleSelectUC = (paket) => {
    setSelectedUC(paket);
    setStep(2);
  };

  const handleSubmit = () => {
    if (!user) { showToast('Silakan login dulu!', 'info'); setCurrentPage('login'); return; }
    if (!idPubg.trim()) { showToast('ID PUBG Mobile wajib diisi!', 'error'); return; }
    if (!selectedPayment) { showToast('Pilih metode pembayaran!', 'error'); return; }

    setLoading(true);
    setTimeout(() => {
      const order = {
        id: `UC-${Date.now()}`,
        jenis: 'Beli UC',
        detail: `${selectedUC.jumlah + selectedUC.bonus} UC`,
        harga: selectedUC.harga,
        status: 'Menunggu Pembayaran',
        pembayaran: selectedPayment,
        tanggal: new Date().toLocaleDateString('id-ID'),
        idPubg,
      };
      addOrder(order);
      setStep(3);
      setLoading(false);
      showToast(`Order UC berhasil! Segera lakukan pembayaran.`, 'success');
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="badge bg-pubg-accent/10 text-pubg-accent border border-pubg-accent/30 mb-4">💎 Top Up UC</span>
          <h1 className="section-title text-white">Beli <span className="gold-gradient-text">Unknown Cash</span></h1>
          <p className="text-gray-400 font-exo mt-2">Harga kompetitif, proses cepat, langsung masuk ke akun PUBG Mobile kamu</p>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {['Pilih Paket', 'Detail Order', 'Selesai'].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 ${step >= i + 1 ? 'text-pubg-gold' : 'text-gray-600'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-orbitron font-bold border-2 transition-all
                  ${step > i + 1 ? 'bg-pubg-gold border-pubg-gold text-black' : step === i + 1 ? 'border-pubg-gold text-pubg-gold' : 'border-gray-600 text-gray-600'}`}>
                  {step > i + 1 ? '✓' : i + 1}
                </div>
                <span className="font-rajdhani font-semibold text-sm hidden sm:block">{s}</span>
              </div>
              {i < 2 && <div className={`w-12 h-px ${step > i + 1 ? 'bg-pubg-gold' : 'bg-pubg-border'}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Pilih Paket */}
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in">
            {paketUC.map((paket) => (
              <div
                key={paket.id}
                onClick={() => handleSelectUC(paket)}
                className={`relative rounded-2xl border-2 p-6 cursor-pointer transition-all duration-300 hover:scale-105
                  ${paket.populer
                    ? 'border-pubg-gold bg-pubg-gold/5 shadow-[0_0_25px_rgba(245,166,35,0.2)]'
                    : 'border-pubg-border bg-pubg-card hover:border-pubg-gold/50'
                  }`}
              >
                {paket.populer && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pubg-gold to-pubg-orange text-black text-xs font-orbitron font-bold px-4 py-1 rounded-full">
                    TERPOPULER
                  </div>
                )}

                <div className="text-center">
                  <div className="text-5xl mb-3">💎</div>
                  <p className="font-orbitron font-black text-3xl text-white">
                    {paket.jumlah.toLocaleString('id-ID')}
                  </p>
                  {paket.bonus > 0 && (
                    <p className="text-pubg-green font-rajdhani font-bold text-sm mt-1">
                      +{paket.bonus} Bonus UC
                    </p>
                  )}
                  <p className="text-gray-400 font-rajdhani text-sm mt-0.5">UC</p>
                  <div className="border-t border-pubg-border my-4" />
                  <p className="font-orbitron font-bold text-pubg-gold text-xl">{formatRupiah(paket.harga)}</p>
                  <p className="text-gray-500 text-xs font-rajdhani mt-1">
                    ≈ {formatRupiah(Math.round(paket.harga / paket.jumlah))}/UC
                  </p>
                </div>

                <button className="mt-4 w-full btn-primary text-sm py-2.5">
                  Pilih Paket
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Step 2: Detail Order */}
        {step === 2 && selectedUC && (
          <div className="max-w-lg mx-auto animate-slide-up">
            <div className="card mb-6">
              <h3 className="font-orbitron font-bold text-white mb-4">📦 Ringkasan Order</h3>
              <div className="bg-pubg-dark rounded-xl p-4 mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">💎</span>
                  <div>
                    <p className="font-orbitron font-bold text-white">
                      {selectedUC.jumlah.toLocaleString('id-ID')} UC
                      {selectedUC.bonus > 0 && <span className="text-pubg-green text-sm ml-2">+{selectedUC.bonus}</span>}
                    </p>
                    <p className="text-gray-400 text-sm font-rajdhani">Unknown Cash PUBG Mobile</p>
                  </div>
                </div>
                <p className="font-orbitron font-bold text-pubg-gold">{formatRupiah(selectedUC.harga)}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-rajdhani font-semibold text-gray-300 mb-1.5">ID PUBG Mobile *</label>
                  <input
                    type="text"
                    value={idPubg}
                    onChange={(e) => setIdPubg(e.target.value)}
                    placeholder="Masukkan ID PUBG Mobile kamu"
                    className="input-field"
                  />
                  <p className="text-gray-500 text-xs mt-1 font-rajdhani">Cek ID di profil PUBG Mobile kamu</p>
                </div>

                <div>
                  <label className="block text-sm font-rajdhani font-semibold text-gray-300 mb-3">Metode Pembayaran *</label>
                  <div className="grid grid-cols-3 gap-2">
                    {metodePembayaran.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setSelectedPayment(m.nama)}
                        className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all text-sm font-rajdhani font-semibold
                          ${selectedPayment === m.nama
                            ? 'border-pubg-gold bg-pubg-gold/10 text-pubg-gold'
                            : 'border-pubg-border text-gray-400 hover:border-pubg-gold/30'
                          }`}
                      >
                        <span className="text-2xl">{m.icon}</span>
                        <span className="text-xs">{m.nama}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="btn-outline flex-1">← Kembali</button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg> Memproses...</>
                ) : '💳 Bayar Sekarang'}
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Sukses */}
        {step === 3 && (
          <div className="max-w-md mx-auto text-center animate-slide-up">
            <div className="card">
              <div className="text-7xl mb-4">🎉</div>
              <h2 className="font-orbitron font-bold text-2xl text-pubg-gold mb-2">Order Berhasil!</h2>
              <p className="text-gray-400 font-exo mb-6">
                Order UC kamu sedang diproses. Lakukan pembayaran ke <strong className="text-white">{selectedPayment}</strong> untuk melanjutkan.
              </p>

              <div className="bg-pubg-dark rounded-xl p-4 mb-6 text-left">
                <div className="flex justify-between text-sm font-rajdhani mb-2">
                  <span className="text-gray-400">Paket</span>
                  <span className="text-white font-bold">{selectedUC?.jumlah.toLocaleString('id-ID')} UC</span>
                </div>
                <div className="flex justify-between text-sm font-rajdhani mb-2">
                  <span className="text-gray-400">Total Bayar</span>
                  <span className="text-pubg-gold font-bold">{formatRupiah(selectedUC?.harga)}</span>
                </div>
                <div className="flex justify-between text-sm font-rajdhani">
                  <span className="text-gray-400">Pembayaran</span>
                  <span className="text-white">{selectedPayment}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setCurrentPage('riwayat')} className="btn-outline flex-1 text-sm">Riwayat Order</button>
                <button onClick={() => { setStep(1); setSelectedUC(null); setSelectedPayment(null); setIdPubg(''); }} className="btn-primary flex-1 text-sm">Order Lagi</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
