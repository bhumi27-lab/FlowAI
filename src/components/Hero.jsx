export default function Hero({ onStart }) {
  const stats = [
    { icon: '🛠️', value: '3 AI Tools' },
    { icon: '🎯', value: 'Zero Prompts Needed' },
    { icon: '⚡', value: '10x Faster' },
  ]

  return (
    <section
      id="hero"
      className="relative w-full min-h-[85vh] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-[#1a1e4a] to-[#1c1235] animate-gradient opacity-80" />

      {/* Decorative orbs */}
      <div className="absolute top-20 left-[10%] w-72 h-72 bg-electric-blue/15 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-electric-purple/15 rounded-full blur-[120px] animate-float" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric-blue/5 rounded-full blur-[200px]" />

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 text-center max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-blue/10 border border-electric-blue/20 mb-8 animate-fadeInUp">
          <span className="w-2 h-2 bg-electric-blue rounded-full animate-pulse" />
          <span className="text-sm font-medium text-electric-blue">Zero-Prompt AI Content Studio</span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-text-primary leading-tight mb-6 animate-fadeInUp" style={{ animationDelay: '0.15s' }}>
          AI That Works{' '}
          <span className="bg-gradient-to-r from-electric-blue to-electric-purple bg-clip-text text-transparent">
            For You
          </span>
        </h2>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          No prompts. No confusion. Just results.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 animate-fadeInUp" style={{ animationDelay: '0.45s' }}>
          <button
            id="hero-start-creating"
            onClick={onStart}
            className="group px-8 py-3.5 bg-gradient-to-r from-electric-blue to-electric-blue-hover rounded-xl text-white font-semibold text-base
              shadow-lg shadow-electric-blue/25 hover:shadow-electric-blue/40
              hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            Start Creating
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </button>
          <button
            id="hero-how-it-works"
            onClick={onStart}
            className="px-8 py-3.5 rounded-xl text-text-secondary font-semibold text-base
              border border-dark-border hover:border-text-muted hover:text-text-primary
              hover:bg-white/5 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            See How It Works
          </button>
        </div>

        {/* Stats Row */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-2 text-text-secondary">
              <span className="text-lg">{stat.icon}</span>
              <span className="text-sm sm:text-base font-medium">{stat.value}</span>
              {i < stats.length - 1 && (
                <span className="hidden sm:block ml-4 sm:ml-6 w-px h-5 bg-dark-border" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-bg to-transparent" />
    </section>
  )
}
