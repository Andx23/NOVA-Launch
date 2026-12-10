import { useEffect, useRef, useState } from 'react'

const chapters = [
  {
    number: '01',
    label: 'THE FIRST IMPRESSION',
    title: 'Todo comienza con una mirada.',
    copy: 'La luz, el encuadre y el espacio crean el primer encuentro entre tu producto y quien lo descubre.',
    image: '/images/scroll-story/01-first-impression.webp',
    alt: 'Perfume fotografiado en una composición editorial de estudio',
    note: '01 / PRESENCIA',
  },
  {
    number: '02',
    label: 'THE DETAILS MATTER',
    title: 'La personalidad vive en los detalles.',
    copy: 'Texturas, materiales y pequeños gestos construyen una imagen que se siente propia y reconocible.',
    image: '/images/scroll-story/02-details.webp',
    alt: 'Productos de cuidado personal en un set fotográfico minimalista',
    note: '02 / TEXTURA',
  },
  {
    number: '03',
    label: 'A WORLD OF ITS OWN',
    title: 'Una imagen abre todo un universo.',
    copy: 'Una dirección visual coherente convierte cada fotografía en parte de una historia de marca más grande.',
    image: '/images/scroll-story/03-visual-world.webp',
    alt: 'Composición de objeto de diseño en un entorno editorial',
    note: '03 / IDENTIDAD',
  },
]

function ScrollStory() {
  const [activeChapter, setActiveChapter] = useState(0)
  const chapterRefs = useRef([])

  useEffect(() => {
    const nodes = chapterRefs.current.filter(Boolean)
    if (!nodes.length || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Number(entry.target.dataset.chapterIndex)
          if (Number.isInteger(index)) setActiveChapter(index)
        }
      })
    }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 })

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const current = chapters[activeChapter]

  return (
    <section className="scroll-story-section" id="experiencia" data-nav-section aria-label="Una historia visual NOVA">
      <div className="story-intro">
        <p className="eyebrow"><span className="eyebrow-dot" /> UNA HISTORIA EN MOVIMIENTO</p>
        <span className="section-index">SCROLL TO DISCOVER / 03 CHAPTERS</span>
      </div>
      <div className="story-layout">
        <div className="story-visual-column">
          <div className="story-visual-sticky">
            <div className="story-visual-frame" key={current.number}>
              <img src={current.image} alt={current.alt} loading="lazy" />
              <div className="story-visual-shade" />
              <span className="story-visual-note">{current.note}</span>
              <span className="story-visual-brand">NOVA® / PRODUCT STUDIO</span>
              <div className="story-visual-counter"><strong>{current.number}</strong><span> / 03</span></div>
            </div>
            <div className="story-progress" aria-label={`Capítulo ${activeChapter + 1} de 3`}>
              {chapters.map((chapter, index) => (
                <button
                  type="button"
                  key={chapter.number}
                  className={index === activeChapter ? 'is-active' : ''}
                  aria-label={`Ir al capítulo ${chapter.number}`}
                  aria-current={index === activeChapter ? 'step' : undefined}
                  onClick={() => chapterRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="story-chapters">
          {chapters.map((chapter, index) => (
            <article
              className={`story-chapter ${index === activeChapter ? 'is-active' : ''}`}
              key={chapter.number}
              ref={(node) => { chapterRefs.current[index] = node }}
              data-chapter-index={index}
            >
              <p className="story-chapter-label"><span>{chapter.number}</span> / {chapter.label}</p>
              <img className="story-chapter-mobile-image" src={chapter.image} alt={chapter.alt} loading="lazy" />
              <h2>{chapter.title}</h2>
              <p className="story-chapter-copy">{chapter.copy}</p>
              <span className="story-chapter-line" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ScrollStory
