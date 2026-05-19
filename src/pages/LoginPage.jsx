import { useState } from 'react';

export default function LoginPage({ setCurrentPage, setUser, showToast }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Demo accounts
  const demoAccounts = [
    { username: 'demo', password: 'demo123', email: 'demo@pubgjoki.id' },
    { username: 'admin', password: 'admin123', email: 'admin@pubgjoki.id' },
  ];

  const validate = () => {
    const errs = {};
    if (!form.username.trim()) errs.username = 'Username wajib diisi';
    if (!form.password) errs.password = 'Password wajib diisi';
    if (form.password && form.password.length < 6) errs.password = 'Password minimal 6 karakter';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    setTimeout(() => {
      const found = demoAccounts.find(
        (a) => a.username === form.username && a.password === form.password
      );
      if (found) {
        setUser({ username: found.username, email: found.email });
        showToast(`Selamat datang, ${found.username}! 🎮`, 'success');
        setCurrentPage('home');
      } else {
        setErrors({ general: 'Username atau password salah!' });
        showToast('Login gagal. Cek kembali data kamu.', 'error');
      }
      setLoading(false);
    }, 1000);
  };

  const handleChange = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: '', general: '' }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-12 relative">
      {/* BG */}
      <div className="absolute inset-0 bg-mesh" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-pubg-gold/5 rounded-full blur-3xl" />

      <div className="relative z-10 w-full max-w-md animate-slide-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-pubg-gold to-pubg-orange rounded-2xl flex items-center justify-center text-black font-orbitron font-black text-2xl mx-auto mb-4 shadow-[0_0_30px_rgba(245,166,35,0.5)]">
            PJ
          </div>
          <h1 className="font-orbitron font-bold text-3xl text-white mb-1">Masuk Akun</h1>
          <p className="text-gray-400 font-exo text-sm">Login untuk mengakses semua layanan</p>
        </div>

        {/* Card */}
        <div className="bg-pubg-card border border-pubg-border rounded-2xl p-8 shadow-2xl">
          {/* Demo hint */}
          <div className="bg-pubg-accent/10 border border-pubg-accent/30 rounded-xl p-3 mb-6 text-xs font-rajdhani text-pubg-accent">
            <strong>Demo:</strong> username: <code className="bg-black/30 px-1 rounded">demo</code> | password: <code className="bg-black/30 px-1 rounded">demo123</code>
          </div>

          {errors.general && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 mb-5 text-sm font-rajdhani text-red-400">
              ⚠ {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-rajdhani font-semibold text-gray-300 mb-2">Username</label>
              <input
                type="text"
                value={form.username}
                onChange={(e) => handleChange('username', e.target.value)}
                placeholder="Masukkan username..."
                className={`input-field ${errors.username ? 'border-red-500' : ''}`}
              />
              {errors.username && <p className="text-red-400 text-xs mt-1 font-rajdhani">{errors.username}</p>}
            </div>

            <div>
              <label className="block text-sm font-rajdhani font-semibold text-gray-300 mb-2">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="Masukkan password..."
                className={`input-field ${errors.password ? 'border-red-500' : ''}`}
              />
              {errors.password && <p className="text-red-400 text-xs mt-1 font-rajdhani">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Memproses...
                </>
              ) : '🔓 Login Sekarang'}
            </button>
          </form>

          <p className="text-center text-sm font-rajdhani text-gray-400 mt-6">
            Belum punya akun?{' '}
            <button
              onClick={() => setCurrentPage('register')}
              className="text-pubg-gold hover:text-pubg-orange font-semibold transition-colors"
            >
              Daftar di sini
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
