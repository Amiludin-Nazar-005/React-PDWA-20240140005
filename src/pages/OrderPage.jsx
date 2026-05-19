import { useState } from 'react';
import { rankList, rankIcons, hargaSolo, hargaDuo, hargaSquad, metodePembayaran, formatRupiah } from '../data/data';

const modeOptions = [
  { key: 'solo', label: 'Solo', icon: '🧍', data: hargaSolo },
  { key: 'duo', label: 'Duo', icon: '👥', data: hargaDuo },
  { key: 'squad', label: 'Squad', icon: '👨‍👩‍👧‍👦', data: hargaSquad },
];

export default function OrderPage({ user, setCurrentPage, showToast, addOrder }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    mode: 'solo',
    rankSekarang: 'Bronze',
    rankTarget: 'Silver',
    idPubg: '',
    passwordPubg: '',
    noWa: '',
    catatan: '',
    pembayaran: '',
  });
  const [orderResult, setOrderResult] = useState(null);

  const currentModeData = modeOptions.find((m) => m.key === form.mode);

  // Hitung harga
  const hitungHarga = () => {
    const fromIdx = rankList.indexOf(form.rankSekarang);
    const toIdx = rankList.indexOf(form.rankTarget);
    if (toIdx <= fromIdx) return 0;
    let total = 0;
    const priceData = currentModeData.data;
    for (let i = fromIdx; i < toIdx; i++) {
      const step = priceData.find((p) => p.from === rankList[i]);
      if (step) total += step.harga;
    }
    return total;
  };

  const totalHarga = hitungHarga();
  const fromIdx = rankList.indexOf(form.rankSekarang);
  const toIdx = rankList.indexOf(form.rankTarget);
  const tierNaik = toIdx - fromIdx;

  const handleChange = (field, value) => setForm((p) => ({ ...p, [field]: value }));

  const validateStep1 = () => {
    if (!form.idPubg.trim()) { showToast('ID PUBG Mobile wajib diisi!', 'error'); return false; }
    if (!form.passwordPubg.trim()) { showToast('Password akun wajib diisi!', 'error'); return false; }
    if (!form.noWa.trim()) { showToast('No. WhatsApp wajib diisi!', 'error'); return false; }
    if (toIdx <= fromIdx) { showToast('Rank target harus lebih tinggi dari rank sekarang!', 'error'); return false; }
    return true;
  };

  const handleOrder = () => {
    if (!user) { showToast('Silakan login dulu untuk order!', 'info'); setCurrentPage('login'); return; }
    if (!validateStep1()) return;
    setStep(2);
  };

  const handleConfirm = () => {
    if (!form.pembayaran) { showToast('Pilih metode pembayaran!', 'error'); return; }
    setLoading(true);
    setTimeout(() => {
      const order = {
        id: `JK-${Date.now()}`,
        jenis: `Joki Rank ${form.mode.charAt(0).toUpperCase() + form.mode.slice(1)}`,
        detail: `${form.rankSekarang} → ${form.rankTarget} (${tierNaik} tier)`,
        harga: totalHarga,
        status: 'Menunggu Pembayaran',
        pembayaran: form.pembayaran,
        tanggal: new Date().toLocaleDateString('id-ID'),
        idPubg: form.idPubg,
        mode: form.mode,
      };
      addOrder(order);
      setOrderResult(order);
      setStep(3);
      setLoading(false);
      showToast('Order joki berhasil dibuat! 🎉', 'success');
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="badge bg-pubg-green/10 text-pubg-green border border-pubg-green/30 mb-4">📋 Form Order</span>
          <h1 className="section-title text-white">Order <span className="gold-gradient-text">Joki Rank</span></h1>
          <p className="text-gray-400 font-exo mt-2">Isi data dengan benar, booster kami akan segera menghubungi</p>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {['Detail Order', 'Pembayaran', 'Konfirmasi'].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 ${step >= i + 1 ? 'text-pubg-gold' : 'text-gray-600'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-orbitron font-bold border-2 transition-all
                  ${step > i + 1 ? 'bg-pubg-gold border-pubg-gold text-black' : step === i + 1 ? 'border-pubg-gold text-pubg-gold' : 'border-gray-600 text-gray-600'}`}>
                  {step > i + 1 ? '✓' : i + 1}
                </div>
                <span className="font-rajdhani font-semibold text-sm hidden sm:block">{s}</span>
              </div>
              {i < 2 && <div className={`w-16 h-px ${step > i + 1 ? 'bg-pubg-gold' : 'bg-pubg-border'}`} />}
            </div>
          ))}
        </div>

        {/* ========== STEP 1 ========== */}
        {step === 1 && (
          <div className="animate-fade-in space-y-6">
            <div className="card">
              <h3 className="font-orbitron font-bold text-white mb-5">🎮 Mode & Rank</h3>

              {/* Mode */}
              <div className="mb-5">
                <label className="block text-sm font-rajdhani font-semibold text-gray-300 mb-3">Mode Permainan</label>
                <div className="grid grid-cols-3 gap-3">
                  {modeOptions.map((m) => (
                    <button
                      key={m.key}
                      onClick={() => handleChange('mode', m.key)}
                      className={`flex flex-col items-center gap-1 p-4 rounded-xl border-2 transition-all
                        ${form.mode === m.key
                          ? 'border-pubg-gold bg-pubg-gold/10 text-pubg-gold'
                          : 'border-pubg-border text-gray-400 hover:border-pubg-gold/30'
                        }`}
                    >
                      <span className="text-3xl">{m.icon}</span>
                      <span className="font-rajdhani font-bold text-sm">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Rank */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-rajdhani font-semibold text-gray-300 mb-2">Rank Sekarang</label>
                  <select
                    value={form.rankSekarang}
                    onChange={(e) => handleChange('rankSekarang', e.target.value)}
                    className="input-field"
                  >
                    {rankList.map((r) => (
                      <option key={r} value={r} className="bg-pubg-dark">
                        {rankIcons[r]} {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-rajdhani font-semibold text-gray-300 mb-2">Rank Target</label>
                  <select
                    value={form.rankTarget}
                    onChange={(e) => handleChange('rankTarget', e.target.value)}
                    className="input-field"
                  >
                    {rankList.map((r) => (
                      <option key={r} value={r} className="bg-pubg-dark">
                        {rankIcons[r]} {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preview harga */}
              {tierNaik > 0 && (
                <div className="mt-4 bg-pubg-gold/5 border border-pubg-gold/20 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-rajdhani font-semibold text-white text-sm">
                      {rankIcons[form.rankSekarang]} {form.rankSekarang} → {rankIcons[form.rankTarget]} {form.rankTarget}
                    </p>
                    <p className="text-gray-400 text-xs font-exo">{tierNaik} tier naik · Mode {form.mode}</p>
                  </div>
                  <p className="font-orbitron font-black text-xl text-pubg-gold">{formatRupiah(totalHarga)}</p>
                </div>
              )}
              {tierNaik <= 0 && (
                <p className="mt-3 text-red-400 text-xs font-rajdhani">⚠ Rank target harus lebih tinggi dari rank sekarang</p>
              )}
            </div>

            <div className="card">
              <h3 className="font-orbitron font-bold text-white mb-5">🔑 Data Akun PUBG</h3>
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 mb-5 text-xs font-rajdhani text-amber-400">
                🔒 Data akun kamu terenkripsi dan aman. Kami TIDAK akan mengubah apapun selain main ranked.
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-rajdhani font-semibold text-gray-300 mb-1.5">ID PUBG Mobile *</label>
                  <input type="text" value={form.idPubg} onChange={(e) => handleChange('idPubg', e.target.value)} placeholder="Contoh: 5123456789" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-rajdhani font-semibold text-gray-300 mb-1.5">Password Akun *</label>
                  <input type="password" value={form.passwordPubg} onChange={(e) => handleChange('passwordPubg', e.target.value)} placeholder="Password akun PUBG Mobile" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-rajdhani font-semibold text-gray-300 mb-1.5">No. WhatsApp *</label>
                  <input type="text" value={form.noWa} onChange={(e) => handleChange('noWa', e.target.value)} placeholder="08xxxxxxxxxx" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-rajdhani font-semibold text-gray-300 mb-1.5">Catatan (opsional)</label>
                  <textarea value={form.catatan} onChange={(e) => handleChange('catatan', e.target.value)} placeholder="Misal: mainkan jam malam saja, jangan join custom room, dll." rows={3} className="input-field resize-none" />
                </div>
              </div>
            </div>

            <button onClick={handleOrder} className="btn-primary w-full py-4 text-lg">
              Lanjut ke Pembayaran →
            </button>
          </div>
        )}

        {/* ========== STEP 2 ========== */}
        {step === 2 && (
          <div className="animate-slide-up space-y-6">
            <div className="card">
              <h3 className="font-orbitron font-bold text-white mb-5">📋 Ringkasan Order</h3>
              <div className="space-y-3 mb-6">
                {[
                  ['Mode', `${modeOptions.find(m => m.key === form.mode)?.icon} ${form.mode.charAt(0).toUpperCase() + form.mode.slice(1)}`],
                  ['Rank', `${rankIcons[form.rankSekarang]} ${form.rankSekarang} → ${rankIcons[form.rankTarget]} ${form.rankTarget}`],
                  ['Tier Naik', `${tierNaik} tier`],
                  ['ID PUBG', form.idPubg],
                  ['WhatsApp', form.noWa],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between items-center py-2 border-b border-pubg-border/50 last:border-0">
                    <span className="text-gray-400 font-rajdhani text-sm">{label}</span>
                    <span className="text-white font-rajdhani font-semibold text-sm">{val}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-2">
                  <span className="font-orbitron font-bold text-white">Total</span>
                  <span className="font-orbitron font-black text-2xl text-pubg-gold">{formatRupiah(totalHarga)}</span>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="font-orbitron font-bold text-white mb-4">💳 Metode Pembayaran</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {metodePembayaran.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => handleChange('pembayaran', m.nama)}
                    className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all font-rajdhani font-semibold text-sm
                      ${form.pembayaran === m.nama
                        ? 'border-pubg-gold bg-pubg-gold/10 text-pubg-gold'
                        : 'border-pubg-border text-gray-400 hover:border-pubg-gold/30'
                      }`}
                  >
                    <span className="text-xl">{m.icon}</span>
                    {m.nama}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="btn-outline flex-1">← Kembali</button>
              <button
                onClick={handleConfirm}
                disabled={loading}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg> Memproses...</>
                ) : '✅ Konfirmasi Order'}
              </button>
            </div>
          </div>
        )}

        {/* ========== STEP 3 ========== */}
        {step === 3 && orderResult && (
          <div className="max-w-md mx-auto text-center animate-slide-up">
            <div className="card">
              <div className="text-7xl mb-4">🚀</div>
              <h2 className="font-orbitron font-bold text-2xl text-pubg-gold mb-2">Order Diterima!</h2>
              <p className="text-gray-400 font-exo mb-6 text-sm">
                Order kamu telah kami terima. Lakukan pembayaran dan booster kami akan segera bekerja!
              </p>

              <div className="bg-pubg-dark rounded-xl p-4 mb-6 text-left space-y-2">
                {[
                  ['No. Order', orderResult.id],
                  ['Layanan', orderResult.detail],
                  ['Total', formatRupiah(orderResult.harga)],
                  ['Pembayaran', orderResult.pembayaran],
                  ['Status', orderResult.status],
                ].map(([l, v]) => (
                  <div key={l} className="flex justify-between text-sm font-rajdhani">
                    <span className="text-gray-400">{l}</span>
                    <span className={`font-bold ${l === 'Status' ? 'text-amber-400' : l === 'Total' ? 'text-pubg-gold' : 'text-white'}`}>{v}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setCurrentPage('riwayat')} className="btn-outline flex-1 text-sm">📋 Riwayat</button>
                <button onClick={() => { setStep(1); setForm({ mode: 'solo', rankSekarang: 'Bronze', rankTarget: 'Silver', idPubg: '', passwordPubg: '', noWa: '', catatan: '', pembayaran: '' }); }} className="btn-primary flex-1 text-sm">Order Lagi</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
