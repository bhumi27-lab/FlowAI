import { useState, useRef, useCallback } from 'react'
import { generateResumeMaterials } from '../services/claude'
import { parseFile } from '../services/fileParser'
import AIInsights from './AIInsights'

const jobRoles = [
  'Software Engineer', 'Product Manager', 'UI/UX Designer',
  'Data Scientist', 'Marketing', 'Sales', 'Other',
]
const companyTypes = ['Startup', 'Scale-up', 'MNC', 'Remote-first', 'Non-profit']
const experienceLevels = ['Fresher', '1-3 years', '3-5 years', '5+ years', 'Senior']

const outputTabs = [
  { id: 'coverLetter', icon: '📧', label: 'Cover Letter' },
  { id: 'linkedinSummary', icon: '💼', label: 'LinkedIn Summary' },
  { id: 'interviewPrep', icon: '🎤', label: 'Interview Prep' },
]

export default function ResumeBuilder() {
  // Form state
  const [resumeText, setResumeText] = useState('')
  const [fileName, setFileName] = useState('')
  const [jobRole, setJobRole] = useState('')
  const [companyType, setCompanyType] = useState('')
  const [experience, setExperience] = useState('')
  const [companyName, setCompanyName] = useState('')

  // Output state
  const [outputs, setOutputs] = useState({ coverLetter: '', linkedinSummary: '', interviewPrep: '' })
  const [activeOutputTab, setActiveOutputTab] = useState('coverLetter')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [fileError, setFileError] = useState('')
  const [metrics, setMetrics] = useState(null)
  const [copied, setCopied] = useState(false)
  const [validationErrors, setValidationErrors] = useState({})
  const [dragOver, setDragOver] = useState(false)
  const [fileParsing, setFileParsing] = useState(false)

  const fileInputRef = useRef(null)
  const outputRef = useRef(null)

  // File handling
  const handleFile = useCallback(async (file) => {
    if (!file) return
    const ext = file.name.split('.').pop().toLowerCase()
    if (!['pdf', 'docx', 'txt'].includes(ext)) {
      setFileError('Please upload a PDF, DOCX, or TXT file.')
      return
    }

    setFileError('')
    setFileName(file.name)
    setFileParsing(true)

    try {
      const text = await parseFile(file)
      setResumeText(text)
      setValidationErrors((v) => ({ ...v, resume: false }))
    } catch (err) {
      setFileError(err.message || 'Failed to parse file.')
      setResumeText('')
      setFileName('')
    } finally {
      setFileParsing(false)
    }
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files?.[0]
    handleFile(file)
  }, [handleFile])

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setDragOver(true)
  }, [])

  const handleDragLeave = useCallback(() => setDragOver(false), [])

  function validate() {
    const errors = {}
    if (!resumeText.trim()) errors.resume = true
    if (!jobRole) errors.jobRole = true
    if (!companyType) errors.companyType = true
    if (!experience) errors.experience = true
    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleGenerate() {
    if (!validate()) return

    setLoading(true)
    setError('')
    setOutputs({ coverLetter: '', linkedinSummary: '', interviewPrep: '' })
    setMetrics(null)

    try {
      const result = await generateResumeMaterials({
        resumeText,
        jobRole: jobRole.toLowerCase(),
        companyType: companyType.toLowerCase(),
        experience: experience.toLowerCase(),
        companyName: companyName.trim(),
      })

      setOutputs({
        coverLetter: result.coverLetter,
        linkedinSummary: result.linkedinSummary,
        interviewPrep: result.interviewPrep,
      })
      setMetrics(result.metrics)
      setActiveOutputTab('coverLetter')

      if (window.innerWidth < 1024 && outputRef.current) {
        setTimeout(() => outputRef.current.scrollIntoView({ behavior: 'smooth' }), 200)
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleCopy() {
    const text = outputs[activeOutputTab]
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const el = document.createElement('textarea')
      el.value = text
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const activeContent = outputs[activeOutputTab]
  const wordCount = activeContent ? activeContent.trim().split(/\s+/).filter(Boolean).length : 0

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      {/* Section Header */}
      <div className="mb-10 sm:mb-14">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-3">
          📄 Resume & Cover Letter Builder
        </h2>
        <p className="text-text-secondary text-lg">
          Upload once. Get everything for your dream job.
        </p>
      </div>

      {/* Two-Column Layout */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* LEFT — Form (60%) */}
        <div className="w-full lg:w-[60%] space-y-8">
          {/* STEP 1: File Upload */}
          <div>
            <label className="block text-sm font-semibold text-text-secondary mb-3 uppercase tracking-wider">
              Step 1 — Upload Resume
            </label>
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`relative w-full min-h-[160px] rounded-xl border-2 border-dashed p-8
                flex flex-col items-center justify-center cursor-pointer transition-all duration-200
                ${dragOver
                  ? 'border-electric-blue bg-electric-blue/10 scale-[1.01]'
                  : validationErrors.resume
                    ? 'border-error/50 bg-dark-card hover:border-error/70'
                    : fileName
                      ? 'border-success/40 bg-success/5'
                      : 'border-dark-border bg-dark-card hover:border-text-muted/50 hover:bg-dark-card-hover'
                }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={(e) => handleFile(e.target.files?.[0])}
                className="hidden"
                id="resume-upload"
              />

              {fileParsing ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-10 h-10 border-3 border-dark-border border-t-electric-blue rounded-full animate-spin" />
                  <p className="text-text-muted text-sm">Parsing your resume...</p>
                </div>
              ) : fileName ? (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-xl bg-success/15 flex items-center justify-center">
                    <svg className="w-6 h-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-text-primary font-medium text-sm">{fileName}</p>
                  <p className="text-text-muted text-xs">{resumeText.length.toLocaleString()} characters extracted</p>
                  <p className="text-electric-blue text-xs mt-1">Click to upload a different file</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-dark-bg flex items-center justify-center">
                    <svg className="w-7 h-7 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                    </svg>
                  </div>
                  <p className="text-text-primary font-medium">Drag your resume here or click to upload</p>
                  <p className="text-text-muted text-xs">PDF, DOCX, or TXT files accepted</p>
                </div>
              )}
            </div>
            {fileError && <p className="text-error text-xs mt-2">{fileError}</p>}
            {validationErrors.resume && !fileError && <p className="text-error text-xs mt-2">Please upload your resume</p>}
          </div>

          {/* STEP 2: Job Details */}
          <div>
            <label className="block text-sm font-semibold text-text-secondary mb-3 uppercase tracking-wider">
              Step 2 — Job Details
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Job Role */}
              <div>
                <label className="block text-xs text-text-muted font-medium mb-1.5">Target Job Role</label>
                <select
                  id="resume-job-role"
                  value={jobRole}
                  onChange={(e) => {
                    setJobRole(e.target.value)
                    setValidationErrors((v) => ({ ...v, jobRole: false }))
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl bg-dark-card border text-text-primary text-sm
                    focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue
                    transition-all duration-200 appearance-none cursor-pointer
                    ${validationErrors.jobRole ? 'border-error/50' : 'border-dark-border'}`}
                >
                  <option value="" className="bg-dark-card">Select role...</option>
                  {jobRoles.map((r) => (
                    <option key={r} value={r} className="bg-dark-card">{r}</option>
                  ))}
                </select>
                {validationErrors.jobRole && <p className="text-error text-xs mt-1">Required</p>}
              </div>

              {/* Company Type */}
              <div>
                <label className="block text-xs text-text-muted font-medium mb-1.5">Company Type</label>
                <select
                  id="resume-company-type"
                  value={companyType}
                  onChange={(e) => {
                    setCompanyType(e.target.value)
                    setValidationErrors((v) => ({ ...v, companyType: false }))
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl bg-dark-card border text-text-primary text-sm
                    focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue
                    transition-all duration-200 appearance-none cursor-pointer
                    ${validationErrors.companyType ? 'border-error/50' : 'border-dark-border'}`}
                >
                  <option value="" className="bg-dark-card">Select type...</option>
                  {companyTypes.map((c) => (
                    <option key={c} value={c} className="bg-dark-card">{c}</option>
                  ))}
                </select>
                {validationErrors.companyType && <p className="text-error text-xs mt-1">Required</p>}
              </div>

              {/* Experience Level */}
              <div>
                <label className="block text-xs text-text-muted font-medium mb-1.5">Experience Level</label>
                <select
                  id="resume-experience"
                  value={experience}
                  onChange={(e) => {
                    setExperience(e.target.value)
                    setValidationErrors((v) => ({ ...v, experience: false }))
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl bg-dark-card border text-text-primary text-sm
                    focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue
                    transition-all duration-200 appearance-none cursor-pointer
                    ${validationErrors.experience ? 'border-error/50' : 'border-dark-border'}`}
                >
                  <option value="" className="bg-dark-card">Select level...</option>
                  {experienceLevels.map((e) => (
                    <option key={e} value={e} className="bg-dark-card">{e}</option>
                  ))}
                </select>
                {validationErrors.experience && <p className="text-error text-xs mt-1">Required</p>}
              </div>

              {/* Company Name (optional) */}
              <div>
                <label className="block text-xs text-text-muted font-medium mb-1.5">Company Name (optional)</label>
                <input
                  id="resume-company-name"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Google, a fintech startup"
                  className="w-full px-4 py-2.5 rounded-xl bg-dark-card border border-dark-border text-text-primary text-sm
                    placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue
                    transition-all duration-200"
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
              id="btn-generate-resume"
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
                  <span>Analyzing your resume and crafting tailored materials...</span>
                </>
              ) : (
                <>
                  <span>⚡</span>
                  <span>Generate My Materials</span>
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
            <div className="bg-dark-card rounded-2xl border border-dark-border min-h-[400px] flex flex-col">
              {/* Output Tabs */}
              <div className="flex border-b border-dark-border">
                {outputTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveOutputTab(tab.id)}
                    className={`flex-1 px-3 py-3 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer
                      ${activeOutputTab === tab.id
                        ? 'text-electric-blue border-b-2 border-electric-blue bg-electric-blue/5'
                        : 'text-text-muted hover:text-text-secondary'
                      }`}
                  >
                    <span className="mr-1">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-6 flex-1 flex flex-col">
                {/* Header with Copy */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-error/60" />
                    <div className="w-3 h-3 rounded-full bg-warning/60" />
                    <div className="w-3 h-3 rounded-full bg-success/60" />
                  </div>
                  {activeContent && (
                    <button
                      id="btn-copy-resume"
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
                      <p className="text-text-muted text-sm animate-pulse">Generating your materials...</p>
                    </div>
                  ) : activeContent ? (
                    <div 
                      className="text-text-primary text-sm leading-relaxed whitespace-pre-wrap"
                      dangerouslySetInnerHTML={{ __html: activeContent.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center py-16">
                      <div className="w-16 h-16 rounded-2xl bg-dark-bg flex items-center justify-center mb-4">
                        <span className="text-3xl">📄</span>
                      </div>
                      <p className="text-text-secondary font-medium mb-1">Your materials will appear here</p>
                      <p className="text-text-muted text-sm">Upload your resume and click Generate</p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                {activeContent && (
                  <div className="mt-4 pt-4 border-t border-dark-border">
                    <span className="text-xs text-text-muted">{wordCount} words</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      {metrics && <AIInsights metrics={metrics} />}
    </section>
  )
}
