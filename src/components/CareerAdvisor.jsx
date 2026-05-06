import { useState } from 'react'
import { generateCareerAdvice } from '../services/claude'
import AIInsights from './AIInsights'

const currentRoles = [
  'Software Engineer', 'Product Manager', 'Designer',
  'Data Scientist', 'Marketing', 'Sales', 'HR', 'Finance',
  'Student', 'Other',
]
const experienceOptions = ['0-2 years', '2-5 years', '5-10 years', '10+ years']
const interestOptions = [
  'AI/ML', 'Web3', 'Fintech', 'Healthcare', 'EdTech',
  'Climate Tech', 'Gaming', 'B2B SaaS', 'Startups',
  'Remote Work', 'Leadership', 'Freelancing',
]
const hoursLabels = { 0: '5 hrs', 1: '10 hrs', 2: '20 hrs', 3: '30+ hrs' }
const hoursValues = { 0: '5 hours', 1: '10 hours', 2: '20 hours', 3: '30+ hours' }
const goalOptions = [
  'Higher Salary', 'Follow My Passion', 'Better Work-Life Balance',
  'Remote Work', 'Leadership Role', 'Start My Own Business',
]

export default function CareerAdvisor() {
  // Form state
  const [currentRole, setCurrentRole] = useState('')
  const [experience, setExperience] = useState('')
  const [interests, setInterests] = useState([])
  const [hoursIdx, setHoursIdx] = useState(1)
  const [goal, setGoal] = useState('')

  // Output state
  const [paths, setPaths] = useState([])
  const [roadmap, setRoadmap] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [metrics, setMetrics] = useState(null)
  const [validationErrors, setValidationErrors] = useState({})
  const [roadmapExpanded, setRoadmapExpanded] = useState(false)

  function toggleInterest(interest) {
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    )
    setValidationErrors((v) => ({ ...v, interests: false }))
  }

  function validate() {
    const errors = {}
    if (!currentRole) errors.currentRole = true
    if (!experience) errors.experience = true
    if (interests.length === 0) errors.interests = true
    if (!goal) errors.goal = true
    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleGenerate() {
    if (!validate()) return

    setLoading(true)
    setError('')
    setPaths([])
    setRoadmap([])
    setMetrics(null)
    setRoadmapExpanded(false)

    try {
      const result = await generateCareerAdvice({
        currentRole,
        experience,
        interests,
        hours: hoursValues[hoursIdx],
        goal,
      })

      setPaths(result.paths)
      setRoadmap(result.roadmap)
      setMetrics(result.metrics)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      {/* Section Header */}
      <div className="mb-10 sm:mb-14">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary mb-3">
          🎯 Career Pivot Advisor
        </h2>
        <p className="text-text-secondary text-lg">
          Discover your next career move with AI guidance
        </p>
      </div>

      {/* Centered Form */}
      <div className="max-w-[900px] mx-auto space-y-8">
        {/* Row 1: Role + Experience */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-text-muted font-medium mb-1.5">Current Role</label>
            <select
              id="career-current-role"
              value={currentRole}
              onChange={(e) => {
                setCurrentRole(e.target.value)
                setValidationErrors((v) => ({ ...v, currentRole: false }))
              }}
              className={`w-full px-4 py-2.5 rounded-xl bg-dark-card border text-text-primary text-sm
                focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue
                transition-all duration-200 appearance-none cursor-pointer
                ${validationErrors.currentRole ? 'border-error/50' : 'border-dark-border'}`}
            >
              <option value="" className="bg-dark-card">Select current role...</option>
              {currentRoles.map((r) => (
                <option key={r} value={r} className="bg-dark-card">{r}</option>
              ))}
            </select>
            {validationErrors.currentRole && <p className="text-error text-xs mt-1">Required</p>}
          </div>

          <div>
            <label className="block text-xs text-text-muted font-medium mb-1.5">Years of Experience</label>
            <select
              id="career-experience"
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
              <option value="" className="bg-dark-card">Select experience...</option>
              {experienceOptions.map((e) => (
                <option key={e} value={e} className="bg-dark-card">{e}</option>
              ))}
            </select>
            {validationErrors.experience && <p className="text-error text-xs mt-1">Required</p>}
          </div>
        </div>

        {/* Row 2: Interest Chips */}
        <div>
          <label className="block text-xs text-text-muted font-medium mb-2.5">
            Areas of Interest <span className="text-text-muted/60">(select multiple)</span>
          </label>
          <div className="flex flex-wrap gap-2.5">
            {interestOptions.map((interest) => {
              const selected = interests.includes(interest)
              return (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer
                    hover:scale-105 active:scale-95
                    ${selected
                      ? 'bg-electric-blue/20 text-electric-blue border border-electric-blue/40 shadow-sm shadow-electric-blue/10'
                      : validationErrors.interests
                        ? 'bg-dark-card text-text-secondary border border-error/40 hover:border-error/60'
                        : 'bg-dark-card text-text-secondary border border-dark-border hover:border-text-muted/50 hover:text-text-primary'
                    }`}
                >
                  {interest}
                </button>
              )
            })}
          </div>
          {validationErrors.interests && <p className="text-error text-xs mt-2">Please select at least one interest</p>}
        </div>

        {/* Row 3: Hours + Goal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Hours slider */}
          <div>
            <label className="block text-xs text-text-muted font-medium mb-1.5">
              Hours Available Per Week: <span className="text-electric-blue font-semibold">{hoursLabels[hoursIdx]}</span>
            </label>
            <input
              id="career-hours"
              type="range"
              min="0"
              max="3"
              step="1"
              value={hoursIdx}
              onChange={(e) => setHoursIdx(Number(e.target.value))}
              className="w-full h-2 bg-dark-border rounded-full appearance-none cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-electric-blue
                [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-electric-blue/30
                [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-all
                [&::-webkit-slider-thumb]:hover:scale-110"
            />
            <div className="flex justify-between text-xs text-text-muted mt-1">
              <span>5 hrs</span>
              <span>10 hrs</span>
              <span>20 hrs</span>
              <span>30+ hrs</span>
            </div>
          </div>

          {/* Goal dropdown */}
          <div>
            <label className="block text-xs text-text-muted font-medium mb-1.5">Primary Goal</label>
            <select
              id="career-goal"
              value={goal}
              onChange={(e) => {
                setGoal(e.target.value)
                setValidationErrors((v) => ({ ...v, goal: false }))
              }}
              className={`w-full px-4 py-2.5 rounded-xl bg-dark-card border text-text-primary text-sm
                focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue
                transition-all duration-200 appearance-none cursor-pointer
                ${validationErrors.goal ? 'border-error/50' : 'border-dark-border'}`}
            >
              <option value="" className="bg-dark-card">Select your goal...</option>
              {goalOptions.map((g) => (
                <option key={g} value={g} className="bg-dark-card">{g}</option>
              ))}
            </select>
            {validationErrors.goal && <p className="text-error text-xs mt-1">Required</p>}
          </div>
        </div>

        {/* Generate Button */}
        <button
          id="btn-generate-career"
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
              <span>Building your personalized career roadmap...</span>
            </>
          ) : (
            <>
              <span>⚡</span>
              <span>Get My Career Roadmap</span>
            </>
          )}
        </button>

        {error && (
          <div className="p-4 rounded-xl bg-error/10 border border-error/30 text-error text-sm">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center gap-4 py-12">
            <div className="w-16 h-16 border-4 border-dark-border border-t-electric-blue rounded-full animate-spin" />
            <p className="text-text-muted text-sm animate-pulse">Analyzing your profile and building career paths...</p>
          </div>
        )}

        {/* Career Path Cards */}
        {paths.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 animate-fadeInUp">
            {paths.map((path, i) => (
              <div
                key={i}
                className="bg-dark-card rounded-2xl border border-dark-border p-6 hover:border-text-muted/30
                  transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg hover:shadow-electric-blue/5"
              >
                {/* Path Number Badge */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric-blue to-electric-purple flex items-center justify-center text-sm font-bold text-white">
                    {i + 1}
                  </div>
                  <span className="text-xs text-text-muted font-medium uppercase tracking-wider">Path {i + 1}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-text-primary mb-4">
                  🎯 {path.title}
                </h3>

                {/* Salary */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm">💰</span>
                  <div>
                    <p className="text-xs text-text-muted">Expected Salary</p>
                    <p className="text-sm font-semibold text-success">{path.salaryRange}</p>
                  </div>
                </div>

                {/* Timeline */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm">⏱️</span>
                  <div>
                    <p className="text-xs text-text-muted">Transition Timeline</p>
                    <p className="text-sm font-semibold text-electric-blue">{path.timeline}</p>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-4">
                  <p className="text-xs text-text-muted mb-2 flex items-center gap-1">
                    <span>🎓</span> Top Skills Required
                  </p>
                  <ul className="space-y-1.5">
                    {(path.skills || []).map((skill, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-text-secondary">
                        <span className="w-1.5 h-1.5 rounded-full bg-electric-blue shrink-0" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* First Step */}
                <div className="pt-4 border-t border-dark-border">
                  <p className="text-xs text-text-muted mb-1 flex items-center gap-1">
                    <span>💡</span> First Step
                  </p>
                  <p className="text-sm text-text-primary leading-relaxed">{path.firstStep}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Learning Roadmap (Expandable) */}
        {roadmap.length > 0 && (
          <div className="animate-fadeInUp">
            <button
              id="btn-toggle-roadmap"
              onClick={() => setRoadmapExpanded(!roadmapExpanded)}
              className="w-full bg-dark-card rounded-2xl border border-dark-border p-5
                flex items-center justify-between cursor-pointer hover:border-text-muted/30
                transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">📚</span>
                <span className="text-lg font-bold text-text-primary">Full Learning Roadmap</span>
              </div>
              <svg
                className={`w-5 h-5 text-text-muted transition-transform duration-300 ${roadmapExpanded ? 'rotate-180' : ''}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                roadmapExpanded ? 'max-h-[2000px] opacity-100 mt-4' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="space-y-4">
                {roadmap.map((phase, i) => (
                  <div
                    key={i}
                    className="bg-dark-card rounded-xl border border-dark-border p-5 relative"
                  >
                    {/* Timeline line */}
                    {i < roadmap.length - 1 && (
                      <div className="absolute left-9 top-full w-0.5 h-4 bg-dark-border" />
                    )}

                    <div className="flex items-start gap-4">
                      {/* Phase indicator */}
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric-blue/20 to-electric-purple/20
                        border border-electric-blue/30 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-electric-blue">{i + 1}</span>
                      </div>

                      <div className="flex-1">
                        {/* Period */}
                        <h4 className="text-base font-bold text-text-primary mb-1">{phase.period}</h4>
                        <p className="text-sm text-text-secondary mb-3">{phase.focus}</p>

                        {/* Skills */}
                        <div className="mb-3">
                          <p className="text-xs text-text-muted font-medium mb-1.5">Skills to Learn:</p>
                          <div className="flex flex-wrap gap-2">
                            {(phase.skills || []).map((skill, j) => (
                              <span key={j} className="px-2.5 py-1 rounded-full bg-electric-blue/10 text-electric-blue text-xs font-medium border border-electric-blue/20">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Resources */}
                        <div>
                          <p className="text-xs text-text-muted font-medium mb-1.5">Free Resources:</p>
                          <ul className="space-y-1">
                            {(phase.resources || []).map((res, j) => (
                              <li key={j} className="flex items-center gap-2 text-xs text-text-secondary">
                                <span className="text-success">→</span>
                                {res}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* AI Insights */}
        {metrics && <AIInsights metrics={metrics} />}
      </div>
    </section>
  )
}
