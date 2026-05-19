export default function Footer({ setCurrentPage }) {
  return (
    <footer className="bg-pubg-darker border-t border-pubg-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-pubg-gold to-pubg-orange rounded-lg flex items-center justify-center text-black font-orbitron font-black">
                PJ
              </div>
              <span className="font-orbitron font-bold text-pubg-gold text-xl">
                PUBG<span className="text-white">JOKI</span>
              </span>
            </div>
            <p className="text-gray-400 font-exo text-sm leading-relaxed max-w-xs">
              Layanan joki PUBG Mobile profesional terpercaya. Tingkatkan rank kamu bersama booster berpengalaman kami.
            </p>
            <div className="flex gap-3 mt-4">
              {['💬 WhatsApp', '📱 Telegram', '🎮 Discord'].map((s) => (
                <span key={s} className="text-xs font-rajdhani text-pubg-gold border border-pubg-gold/30 px-2 py-1 rounded-full">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-orbitron font-bold text-white text-sm mb-4 uppercase tracking-wider">Layanan</h4>
            <ul className="space-y-2">
              {[
                ['Harga Joki Rank', 'harga'],
                ['Beli UC', 'beli-uc'],
                ['Order Joki', 'order'],
                ['Riwayat Order', 'riwayat'],
              ].map(([label, page]) => (
                <li key={page}>
                  <button
                    onClick={() => setCurrentPage(page)}
                    className="text-gray-400 hover:text-pubg-gold font-rajdhani text-sm transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron font-bold text-white text-sm mb-4 uppercase tracking-wider">Info</h4>
            <ul className="space-y-2 text-sm font-rajdhani text-gray-400">
              <li>⏰ Layanan 24/7</li>
              <li>🔒 Akun 100% Aman</li>
              <li>✅ Garansi Rank</li>
              <li>📸 SS Bukti Lengkap</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-pubg-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs font-exo">
            © 2025 PUBGJoki. Dibuat untuk keperluan tugas kuliah frontend development.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-pubg-green rounded-full animate-pulse"></div>
            <span className="text-xs text-pubg-green font-rajdhani">Server Online</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
