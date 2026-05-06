const links = [
  { label: 'About', href: '#' },
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
]

export default function Footer() {
  return (
    <footer className="w-full bg-dark-card border-t border-dark-border">
      <div className="w-full px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left: Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric-blue to-electric-purple flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-text-primary">FlowAI</p>
              <p className="text-xs text-text-muted">Zero Prompts. Maximum Results.</p>
            </div>
          </div>

          {/* Center: Links */}
          <div className="flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-sm text-text-muted hover:text-text-primary transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Attribution */}
          <p className="text-xs text-text-muted text-center sm:text-right">
            Built with ❤️ for PromptWars x Ascent Hackathon
          </p>
        </div>

        {/* Bottom Divider */}
        <div className="mt-8 pt-6 border-t border-dark-border text-center">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} FlowAI. Powered by Groq llama-3.3-70b-versatile.
          </p>
        </div>
      </div>
    </footer>
  )
}
