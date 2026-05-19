import { useState } from 'react';

export default function RegisterPage({ setCurrentPage, setUser, showToast }) {
  const [form, setForm] = useState({ username: '', email: '', password: '', konfirmasi: '', noHp: '' });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.username.trim()) errs.username = 'Username wajib diisi';
    else if (form.username.length < 3) errs.username = 'Username minimal 3 karakter';
    if (!form.email.trim()) errs.email = 'Email wajib diisi';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Format email tidak valid';
    if (!form.noHp.trim()) errs.noHp = 'No. HP wajib diisi';
    if (!form.password) errs.password = 'Password wajib diisi';
    else if (form.password.length < 6) errs.password = 'Password minimal 6 karakter';
    if (!form.konfirmasi) errs.konfirmasi = 'Konfirmasi password wajib diisi';
    else if (form.password !== form.konfirmasi) errs.konfirmasi = 'Password tidak cocok';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setUser({ username: form.username, email: form.email, noHp: form.noHp });
      showToast(`Akun berhasil dibuat! Selamat datang, ${form.username} 🎉`, 'success');
      setCurrentPage('home');
      setLoading(false);
    }, 1200);
  };

  const handleChange = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: '' }));
  };

  const fields = [
    { key: 'username', label: 'Username', type: 'text', placeholder: 'Minimal 3 karakter' },
    { key: 'email', label: 'Email', type: 'email', placeholder: 'contoh@email.com' },
    { key: 'noHp', label: 'No. WhatsApp / Telegram', type: 'text', placeholder: '08xxxxxxxxxx' },
    { key: 'password', label: 'Password', type: 'password', placeholder: 'Minimal 6 karakter' },
    { key: 'konfirmasi', label: 'Konfirmasi Password', type: 'password', placeholder: 'Ulangi password' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-12 relative">
      <div className="absolute inset-0 bg-mesh" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-pubg-orange/5 rounded-full blur-3xl" />

      <div className="relative z-10 w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-pubg-gold to-pubg-orange rounded-2xl flex items-center justify-center text-black font-orbitron font-black text-2xl mx-auto mb-4 shadow-[0_0_30px_rgba(245,166,35,0.5)]">
            PJ
          </div>
          <h1 className="font-orbitron font-bold text-3xl text-white mb-1">Buat Akun</h1>
          <p className="text-gray-400 font-exo text-sm">Daftar gratis & mulai order joki</p>
        </div>

        <div className="bg-pubg-card border border-pubg-border rounded-2xl p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(({ key, label, type, placeholder }) => (
              <div key={key}>
                <label className="block text-sm font-rajdhani font-semibold text-gray-300 mb-1.5">{label}</label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={(e) => handleChange(key, e.target.value)}
                  placeholder={placeholder}
                  className={`input-field ${errors[key] ? 'border-red-500' : ''}`}
                />
                {errors[key] && <p className="text-red-400 text-xs mt-1 font-rajdhani">{errors[key]}</p>}
              </div>
            ))}

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-4 text-base disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Mendaftarkan...
                  </>
                ) : '🎮 Daftar Sekarang'}
              </button>
            </div>
          </form>

          <p className="text-center text-sm font-rajdhani text-gray-400 mt-5">
            Sudah punya akun?{' '}
            <button onClick={() => setCurrentPage('login')} className="text-pubg-gold hover:text-pubg-orange font-semibold transition-colors">
              Login di sini
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
