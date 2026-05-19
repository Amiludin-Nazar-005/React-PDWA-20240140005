import { useState } from 'react';

export default function Navbar({ currentPage, setCurrentPage, user, setUser }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'harga', label: 'Harga Joki' },
    { id: 'beli-uc', label: 'Beli UC' },
    { id: 'order', label: 'Order' },
    { id: 'riwayat', label: 'Riwayat' },
  ];

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-pubg-darker/95 backdrop-blur-md border-b border-pubg-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-pubg-gold to-pubg-orange rounded-lg flex items-center justify-center text-black font-orbitron font-black text-sm group-hover:scale-110 transition-transform">
              PJ
            </div>
            <span className="font-orbitron font-bold text-pubg-gold text-lg hidden sm:block">
              PUBG<span className="text-white">JOKI</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`px-4 py-2 rounded-lg font-rajdhani font-semibold text-sm transition-all duration-200
                  ${currentPage === item.id
                    ? 'bg-pubg-gold/10 text-pubg-gold border border-pubg-gold/30'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-pubg-card border border-pubg-border rounded-lg px-3 py-1.5">
                  <div className="w-6 h-6 bg-gradient-to-br from-pubg-gold to-pubg-orange rounded-full flex items-center justify-center text-black text-xs font-bold">
                    {user.username[0].toUpperCase()}
                  </div>
                  <span className="text-sm font-rajdhani text-white">{user.username}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="text-xs font-rajdhani text-red-400 hover:text-red-300 border border-red-400/30 hover:border-red-400/60 px-3 py-1.5 rounded-lg transition-all"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage('login')}
                  className="btn-outline text-sm py-2 px-4"
                >
                  Login
                </button>
                <button
                  onClick={() => setCurrentPage('register')}
                  className="btn-primary text-sm py-2 px-4"
                >
                  Daftar
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-400 hover:text-white p-2"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-pubg-darker border-t border-pubg-border animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setCurrentPage(item.id); setMenuOpen(false); }}
                className={`w-full text-left px-4 py-3 rounded-lg font-rajdhani font-semibold transition-all
                  ${currentPage === item.id
                    ? 'bg-pubg-gold/10 text-pubg-gold'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 border-t border-pubg-border">
              {user ? (
                <div className="flex items-center justify-between">
                  <span className="font-rajdhani text-pubg-gold">{user.username}</span>
                  <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="text-red-400 text-sm">
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => { setCurrentPage('login'); setMenuOpen(false); }} className="btn-outline flex-1 text-sm py-2">Login</button>
                  <button onClick={() => { setCurrentPage('register'); setMenuOpen(false); }} className="btn-primary flex-1 text-sm py-2">Daftar</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
