import { useState } from 'react'

const tabs = [
  { id: 'content', label: 'Content Generator' },
  { id: 'resume', label: 'Resume Builder' },
  { id: 'career', label: 'Career Advisor' },
]

export default function Navbar({ activeTab, onTabChange }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full bg-dark-card/95 backdrop-blur-md border-b border-dark-border">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        {/* Top Row */}
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo + Tagline */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Lightning bolt icon */}
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-electric-blue to-electric-purple flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary tracking-tight">FlowAI</h1>
              <p className="text-[11px] text-text-muted -mt-0.5 hidden sm:block">Zero Prompts. Maximum Results.</p>
            </div>
          </div>

          {/* Desktop Tabs */}
          <div className="hidden md:flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                id={`nav-${tab.id}`}
                onClick={() => onTabChange(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer
                  ${activeTab === tab.id
                    ? 'bg-electric-blue/15 text-electric-blue shadow-[inset_0_-2px_0_0_#3B82F6]'
                    : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            id="nav-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pb-4 space-y-1 border-t border-dark-border pt-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                onTabChange(tab.id)
                setMobileOpen(false)
              }}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer
                ${activeTab === tab.id
                  ? 'bg-electric-blue/15 text-electric-blue'
                  : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
