import { testimoni, formatRupiah } from '../data/data';

export default function HomePage({ setCurrentPage, user }) {
  const stats = [
    { label: 'Order Selesai', value: '12.4K+', icon: '✅' },
    { label: 'Pelanggan Puas', value: '8.9K+', icon: '😊' },
    { label: 'Booster Pro', value: '45+', icon: '🎯' },
    { label: 'Rating', value: '4.9/5', icon: '⭐' },
  ];

  const features = [
    { icon: '🔒', title: 'Akun 100% Aman', desc: 'VPN & device terproteksi, akun kamu tidak berisiko.' },
    { icon: '⚡', title: 'Proses Cepat', desc: 'Booster mulai dalam 1 jam setelah pembayaran.' },
    { icon: '📸', title: 'Bukti Lengkap', desc: 'Screenshot setiap match dan rank naik dikirim real-time.' },
    { icon: '🛡️', title: 'Garansi Rank', desc: 'Rank turun setelah joki? Kami ulang gratis!' },
    { icon: '💬', title: 'CS 24/7', desc: 'Customer service siap membantu kapan saja.' },
    { icon: '💎', title: 'Booster Top Global', desc: 'Tim kami terdiri dari pemain rank Conqueror aktif.' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background effects */}
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pubg-gold/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pubg-orange/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        {/* Decorative lines */}
        <div className="absolute top-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-pubg-gold/20 to-transparent" />
        <div className="absolute bottom-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-pubg-orange/20 to-transparent" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-pubg-gold/10 border border-pubg-gold/30 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <div className="w-2 h-2 bg-pubg-green rounded-full animate-pulse" />
            <span className="text-pubg-gold font-rajdhani font-semibold text-sm uppercase tracking-widest">
              Layanan Aktif 24/7
            </span>
          </div>

          {/* Title */}
          <h1 className="font-orbitron font-black text-5xl md:text-7xl leading-tight mb-6 animate-slide-up">
            <span className="block text-white">BOOST YOUR</span>
            <span className="block gold-gradient-text glow-text text-glow-gold">
              PUBG RANK
            </span>
            <span className="block text-white">SEKARANG!</span>
          </h1>

          <p className="text-gray-400 font-exo text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Tim booster profesional Conqueror siap mendampingi rank kamu. 
            Solo, Duo, Squad — semua tersedia dengan harga terjangkau dan hasil terjamin.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => setCurrentPage('order')}
              className="btn-primary text-lg py-4 px-10 shadow-[0_0_30px_rgba(245,166,35,0.4)]"
            >
              🚀 Order Joki Sekarang
            </button>
            <button
              onClick={() => setCurrentPage('harga')}
              className="btn-outline text-lg py-4 px-10"
            >
              💰 Lihat Harga
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-pubg-card/50 backdrop-blur-sm border border-pubg-border rounded-xl p-4 hover:border-pubg-gold/30 transition-all"
              >
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="font-orbitron font-bold text-2xl text-pubg-gold">{stat.value}</div>
                <div className="text-gray-400 text-xs font-rajdhani mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-pubg-gold/40 rounded-full flex items-start justify-center pt-2">
            <div className="w-1 h-3 bg-pubg-gold rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title gold-gradient-text">Kenapa Pilih Kami?</h2>
            <p className="text-gray-400 font-exo mt-3">Layanan joki terpercaya dengan standar profesional</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="card hover:scale-105 hover:border-glow group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
                <h3 className="font-orbitron font-bold text-white text-lg mb-2">{f.title}</h3>
                <p className="text-gray-400 font-exo text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className="py-16 px-4 bg-pubg-card/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title text-white mb-10">Layanan Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '🏆',
                title: 'Joki Rank',
                desc: 'Solo, Duo, Squad & Ultimate Legend',
                color: 'from-pubg-gold/20 to-pubg-orange/10',
                border: 'border-pubg-gold/40',
                action: () => setCurrentPage('harga'),
                cta: 'Lihat Harga',
              },
              {
                icon: '💎',
                title: 'Beli UC',
                desc: 'UC murah, harga bersaing langsung ke akun',
                color: 'from-pubg-accent/20 to-blue-900/20',
                border: 'border-pubg-accent/40',
                action: () => setCurrentPage('beli-uc'),
                cta: 'Beli UC',
              },
              {
                icon: '📋',
                title: 'Order Sekarang',
                desc: 'Isi form order & kami proses segera',
                color: 'from-pubg-green/20 to-teal-900/20',
                border: 'border-pubg-green/40',
                action: () => setCurrentPage('order'),
                cta: 'Order',
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`relative rounded-2xl border ${item.border} bg-gradient-to-br ${item.color} p-8 text-center cursor-pointer hover:scale-105 transition-all duration-300`}
                onClick={item.action}
              >
                <div className="text-6xl mb-4 animate-float">{item.icon}</div>
                <h3 className="font-orbitron font-bold text-white text-xl mb-2">{item.title}</h3>
                <p className="text-gray-400 font-exo text-sm mb-6">{item.desc}</p>
                <span className="btn-primary text-sm py-2 px-6">{item.cta}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title gold-gradient-text">Kata Pelanggan</h2>
            <p className="text-gray-400 font-exo mt-3">Ribuan pemain sudah mempercayai kami</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimoni.map((t) => (
              <div key={t.id} className="card hover:border-pubg-gold/30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-pubg-gold/30 to-pubg-orange/20 rounded-full flex items-center justify-center text-xl">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-rajdhani font-bold text-white text-sm">{t.nama}</p>
                    <p className="text-pubg-gold text-xs font-orbitron">{t.rank}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-sm ${i < t.rating ? 'text-pubg-gold' : 'text-gray-600'}`}>★</span>
                  ))}
                </div>
                <p className="text-gray-400 font-exo text-sm leading-relaxed italic">"{t.pesan}"</p>
                <p className="text-gray-600 text-xs font-rajdhani mt-3">{t.tanggal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-pubg-gold/10 via-pubg-orange/5 to-pubg-gold/10 border border-pubg-gold/20 rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-mesh" />
          <div className="relative z-10">
            <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white mb-4">
              Ready to <span className="gold-gradient-text">RANK UP</span>?
            </h2>
            <p className="text-gray-400 font-exo mb-8 text-lg">
              Jangan stuck di rank yang sama. Biarkan booster kami bekerja untuk kamu!
            </p>
            <button
              onClick={() => setCurrentPage(user ? 'order' : 'login')}
              className="btn-primary text-xl py-5 px-14 animate-pulse-gold"
            >
              🎯 {user ? 'Order Sekarang' : 'Login & Order'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
