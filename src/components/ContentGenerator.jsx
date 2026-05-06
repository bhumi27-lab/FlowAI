import { useState, useRef } from 'react'
import { generateContent, estimateTokens } from '../services/claude'
import AIInsights from './AIInsights'

const contentTypes = [
  { id: 'linkedin', icon: '💼', label: 'LinkedIn Post' },
  { id: 'blog', icon: '📝', label: 'Blog Article' },
  { id: 'email', icon: '📧', label: 'Cold Email' },
  { id: 'twitter', icon: '🐦', label: 'Twitter Thread' },
]

const tones = ['Professional', 'Casual', 'Witty', 'Inspirational']
const audiences = ['Students', 'Founders', 'Developers', 'Corporate', 'Creators']
const lengthLabels = { 0: 'Short', 1: 'Medium', 2: 'Long' }
const lengthValues = { 0: 'short', 1: 'medium', 2: 'long' }

export default function ContentGenerator() {
  const [contentType, setContentType] = useState('')
  const [tone, setTone] = useState('')
  const [audience, setAudience] = useState('')
  const [topic, setTopic] = useState('')
  const [lengthIdx, setLengthIdx] = useState(1)
  const [context, setContext] = useState('')

  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [metrics, setMetrics] = useState(null)
  const [validationErrors, setValidationErrors] = useState({})

  const outputRef = useRef(null)

  function validate() {
    const errors = {}
    if (!contentType) errors.contentType = true
    if (!tone) errors.tone = true
    if (!audience) errors.audience = true
    if (!topic.trim()) errors.topic = true
    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleGenerate() {
    if (!validate()) return

    setLoading(true)
    setError('')
    setOutput('')
    setMetrics(null)

    try {
      const result = await generateContent({
        contentType,
        tone: tone.toLowerCase(),
        audience: audience.toLowerCase(),
        topic: topic.trim(),
        length: lengthValues[lengthIdx],
        context: context.trim(),
      })

      setOutput(result.content)
      setMetrics(result.metrics)

      // Scroll to output on mobile
      if (window.innerWidth < 768 && outputRef.current) {
        setTimeout(() => outputRef.current.scrollIntoView({ behavior: 'smooth' }), 200)
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback
      const el = document.createElement('textarea')
      el.value = output
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  function handleRegenerate() {
    handleGenerate()
  }

  const wordCount = output ? output.trim().split(/\s+/).filter(Boolean).length : 0

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      {/* Section Header */}
      <div className="mb-10 sm:mb-14">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-3">
          ✍️ Content Generator
        </h2>
        <p className="text-text-secondary text-lg">
          Create professional content in seconds
        </p>
      </div>

      {/* Two-Column Layout */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* LEFT — Form (60%) */}
        <div className="w-full lg:w-[60%] space-y-8">
          {/* STEP 1: Content Type */}
          <div>
            <label className="block text-sm font-semibold text-text-secondary mb-3 uppercase tracking-wider">
              Step 1 — Content Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {contentTypes.map((ct) => (
                <button
                  key={ct.id}
                  id={`content-type-${ct.id}`}
                  onClick={() => {
                    setContentType(ct.id)
                    setValidationErrors((e) => ({ ...e, contentType: false }))
                  }}
                  className={`relative p-4 rounded-xl border-2 text-center transition-all duration-200 cursor-pointer
                    hover:scale-[1.03] active:scale-[0.97]
                    ${contentType === ct.id
                      ? 'border-electric-blue bg-electric-blue/10 glow-blue'
                      : validationErrors.contentType
                        ? 'border-error/50 bg-dark-card hover:border-error/70'
                        : 'border-dark-border bg-dark-card hover:border-text-muted/50'
                    }`}
                >
                  <span className="text-2xl block mb-2">{ct.icon}</span>
                  <span className="text-sm font-medium text-text-primary">{ct.label}</span>
                </button>
              ))}
            </div>
            {validationErrors.contentType && (
              <p className="text-error text-xs mt-2">Please select a content type</p>
            )}
          </div>

          {/* STEP 2: Preferences */}
          <div>
            <label className="block text-sm font-semibold text-text-secondary mb-3 uppercase tracking-wider">
              Step 2 — Preferences
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Tone */}
              <div>
                <label className="block text-xs text-text-muted font-medium mb-1.5">Tone</label>
                <select
                  id="select-tone"
                  value={tone}
                  onChange={(e) => {
                    setTone(e.target.value)
                    setValidationErrors((v) => ({ ...v, tone: false }))
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl bg-dark-card border text-text-primary text-sm
                    focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue
                    transition-all duration-200 appearance-none cursor-pointer
                    ${validationErrors.tone ? 'border-error/50' : 'border-dark-border'}`}
                >
                  <option value="" className="bg-dark-card">Select tone...</option>
                  {tones.map((t) => (
                    <option key={t} value={t} className="bg-dark-card">{t}</option>
                  ))}
                </select>
                {validationErrors.tone && <p className="text-error text-xs mt-1">Required</p>}
              </div>

              {/* Audience */}
              <div>
                <label className="block text-xs text-text-muted font-medium mb-1.5">Target Audience</label>
                <select
                  id="select-audience"
                  value={audience}
                  onChange={(e) => {
                    setAudience(e.target.value)
                    setValidationErrors((v) => ({ ...v, audience: false }))
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl bg-dark-card border text-text-primary text-sm
                    focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue
                    transition-all duration-200 appearance-none cursor-pointer
                    ${validationErrors.audience ? 'border-error/50' : 'border-dark-border'}`}
                >
                  <option value="" className="bg-dark-card">Select audience...</option>
                  {audiences.map((a) => (
                    <option key={a} value={a} className="bg-dark-card">{a}</option>
                  ))}
                </select>
                {validationErrors.audience && <p className="text-error text-xs mt-1">Required</p>}
              </div>

              {/* Topic */}
              <div className="sm:col-span-2">
                <label className="block text-xs text-text-muted font-medium mb-1.5">Topic</label>
                <input
                  id="input-topic"
                  type="text"
                  value={topic}
                  onChange={(e) => {
                    setTopic(e.target.value)
                    setValidationErrors((v) => ({ ...v, topic: false }))
                  }}
                  placeholder="e.g. AI trends, startup journey, remote work tips"
                  className={`w-full px-4 py-2.5 rounded-xl bg-dark-card border text-text-primary text-sm
                    placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue
                    transition-all duration-200
                    ${validationErrors.topic ? 'border-error/50' : 'border-dark-border'}`}
                />
                {validationErrors.topic && <p className="text-error text-xs mt-1">Topic is required</p>}
              </div>

              {/* Length Slider */}
              <div className="sm:col-span-2">
                <label className="block text-xs text-text-muted font-medium mb-1.5">
                  Length: <span className="text-electric-blue font-semibold">{lengthLabels[lengthIdx]}</span>
                </label>
                <input
                  id="slider-length"
                  type="range"
                  min="0"
                  max="2"
                  step="1"
                  value={lengthIdx}
                  onChange={(e) => setLengthIdx(Number(e.target.value))}
                  className="w-full h-2 bg-dark-border rounded-full appearance-none cursor-pointer
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                    [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-electric-blue
                    [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-electric-blue/30
                    [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-all
                    [&::-webkit-slider-thumb]:hover:scale-110"
                />
                <div className="flex justify-between text-xs text-text-muted mt-1">
                  <span>Short</span>
                  <span>Medium</span>
                  <span>Long</span>
                </div>
              </div>

              {/* Context */}
              <div className="sm:col-span-2">
                <label className="block text-xs text-text-muted font-medium mb-1.5">Additional Context (optional)</label>
                <textarea
                  id="textarea-context"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  rows={3}
                  placeholder="Any additional details, keywords, or specific requirements..."
                  className="w-full px-4 py-2.5 rounded-xl bg-dark-card border border-dark-border text-text-primary text-sm
                    placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue
                    transition-all duration-200 resize-none"
                />
              </div>
            </div>
          </div>

          {/* STEP 3: Generate */}
          <div>
            <label className="block text-sm font-semibold text-text-secondary mb-3 uppercase tracking-wider">
              Step 3 — Generate
            </label>
            <button
              id="btn-generate"
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-electric-blue to-electric-blue-hover
                text-white font-bold text-base shadow-lg shadow-electric-blue/25
                hover:shadow-electric-blue/40 hover:scale-[1.01] active:scale-[0.99]
                disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100
                transition-all duration-200 cursor-pointer flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                    <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
                  </svg>
                  <span>FlowAI is crafting your content...</span>
                </>
              ) : (
                <>
                  <span>⚡</span>
                  <span>Generate Content</span>
                </>
              )}
            </button>

            {error && (
              <div className="mt-4 p-4 rounded-xl bg-error/10 border border-error/30 text-error text-sm">
                <strong>Error:</strong> {error}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — Output (40%) */}
        <div ref={outputRef} className="w-full lg:w-[40%]">
          <div className="sticky top-24">
            <div className="bg-dark-card rounded-2xl border border-dark-border p-6 min-h-[400px] flex flex-col">
              {/* Output Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-error/60" />
                  <div className="w-3 h-3 rounded-full bg-warning/60" />
                  <div className="w-3 h-3 rounded-full bg-success/60" />
                </div>
                {output && (
                  <button
                    id="btn-copy"
                    onClick={handleCopy}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-dark-bg border border-dark-border
                      text-text-secondary hover:text-text-primary hover:border-text-muted/50
                      transition-all duration-200 cursor-pointer flex items-center gap-1.5"
                  >
                    {copied ? (
                      <>
                        <svg className="w-3.5 h-3.5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        Copied!
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Copy
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Output Content */}
              <div className="flex-1 overflow-auto">
                {loading ? (
                  <div className="flex flex-col items-center justify-center h-full gap-4 py-16">
                    <div className="w-12 h-12 border-3 border-dark-border border-t-electric-blue rounded-full animate-spin" />
                    <p className="text-text-muted text-sm animate-pulse">Generating your content...</p>
                  </div>
                ) : output ? (
                  <div className="text-text-primary text-sm leading-relaxed whitespace-pre-wrap">
                    {output}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center py-16">
                    <div className="w-16 h-16 rounded-2xl bg-dark-bg flex items-center justify-center mb-4">
                      <span className="text-3xl">✨</span>
                    </div>
                    <p className="text-text-secondary font-medium mb-1">Your content will appear here</p>
                    <p className="text-text-muted text-sm">Fill in the form and click Generate</p>
                  </div>
                )}
              </div>

              {/* Output Footer */}
              {output && (
                <div className="mt-4 pt-4 border-t border-dark-border flex items-center justify-between">
                  <span className="text-xs text-text-muted">
                    {wordCount} words
                  </span>
                  <button
                    id="btn-regenerate"
                    onClick={handleRegenerate}
                    disabled={loading}
                    className="px-4 py-2 rounded-lg text-xs font-medium bg-electric-purple/15 text-electric-purple
                      border border-electric-purple/30 hover:bg-electric-purple/25 hover:border-electric-purple/50
                      disabled:opacity-50 transition-all duration-200 cursor-pointer flex items-center gap-1.5"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Regenerate
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights Panel */}
      {metrics && <AIInsights metrics={metrics} />}
    </section>
  )
}
