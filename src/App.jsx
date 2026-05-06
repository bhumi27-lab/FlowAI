import { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ContentGenerator from './components/ContentGenerator'
import ResumeBuilder from './components/ResumeBuilder'
import CareerAdvisor from './components/CareerAdvisor'
import Footer from './components/Footer'

const sectionIds = ['content', 'resume', 'career']

function App() {
  const [activeTab, setActiveTab] = useState('content')
  const isScrollingRef = useRef(false)

  // Intersection Observer — highlight active tab based on scroll position
  useEffect(() => {
    const observers = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !isScrollingRef.current) {
            setActiveTab(id)
          }
        },
        { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const scrollToSection = (sectionId) => {
    setActiveTab(sectionId)
    isScrollingRef.current = true

    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    // Re-enable observer after scroll finishes
    setTimeout(() => {
      isScrollingRef.current = false
    }, 1000)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar activeTab={activeTab} onTabChange={scrollToSection} />
      <main className="flex-1">
        <Hero onStart={() => scrollToSection('content')} />
        <div id="content">
          <ContentGenerator />
        </div>
        <div id="resume">
          <ResumeBuilder />
        </div>
        <div id="career">
          <CareerAdvisor />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
