import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import Benefits from './sections/Benefits.jsx'
import Portfolio from './sections/Portfolio.jsx'
import ScrollStory from './sections/ScrollStory.jsx'
import VisualGuide from './sections/VisualGuide.jsx'
import Process from './sections/Process.jsx'
import FAQ from './sections/FAQ.jsx'
import ContactForm from './sections/ContactForm.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

function App() {
  const [selectedGoal, setSelectedGoal] = useState('catalogo')
  const [activeSection, setActiveSection] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    let revealObserver
    let sectionObserver
    let frameId = 0

    if ('IntersectionObserver' in window) {
      if (!reduceMotion) {
        root.classList.add('reveal-enabled')
        revealObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              observer.unobserve(entry.target)
            }
          })
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 })
        document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element))
      }

      const sections = [...document.querySelectorAll('[data-nav-section]')]
      sectionObserver = new IntersectionObserver((entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting && entry.target.id)
        if (visible.length) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)
          setActiveSection(visible[0].target.id)
        }
      }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5] })
      sections.forEach((section) => sectionObserver.observe(section))
    }

    const updateScroll = () => {
      const maxScroll = root.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0
      root.style.setProperty('--page-scroll-progress', `${progress * 100}%`)
      if (!reduceMotion) {
        const hero = document.querySelector('.hero-section')
        if (hero) {
          const heroProgress = Math.max(0, Math.min(window.scrollY / Math.max(hero.offsetHeight, 1), 1))
          root.style.setProperty('--hero-scroll-scale', (heroProgress * 0.1).toFixed(3))
        }
      }
      setIsScrolled(window.scrollY > 36)
    }

    const onScroll = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(() => {
        updateScroll()
        frameId = 0
      })
    }

    updateScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateScroll)

    return () => {
      revealObserver?.disconnect()
      sectionObserver?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateScroll)
      if (frameId) window.cancelAnimationFrame(frameId)
      root.classList.remove('reveal-enabled')
      root.style.removeProperty('--page-scroll-progress')
      root.style.removeProperty('--hero-scroll-scale')
    }
  }, [])

  return (
    <div className="site-shell" id="inicio">
      <div className="page-progress" aria-hidden="true"><span /></div>
      <Navbar activeSection={activeSection} isScrolled={isScrolled} />
      <main id="contenido">
        <Hero />
        <Benefits />
        <Portfolio />
        <ScrollStory />
        <VisualGuide selectedGoal={selectedGoal} onSelect={setSelectedGoal} />
        <Process />
        <FAQ />
        <ContactForm selectedGoal={selectedGoal} onGoalChange={setSelectedGoal} />
      </main>
      <Footer />
    </div>
  )
}

export default App
