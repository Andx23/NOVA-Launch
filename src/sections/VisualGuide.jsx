import { visualGuideOptions } from '../data/visualGuideOptions.js'

function VisualGuide({ selectedGoal, onSelect }) {
  const selectedIndex = visualGuideOptions.findIndex((option) => option.id === selectedGoal)
  const recommendation = visualGuideOptions[selectedIndex] ?? visualGuideOptions[0]

  return (
    <section className="visual-guide-section" id="orientador" data-nav-section aria-labelledby="guide-title">
      <div className="guide-backdrop" aria-hidden="true" />
      <div className="guide-inner">
        <div className="section-topline guide-topline">
          <p className="eyebrow"><span className="eyebrow-dot" /> ENCUENTRA TU DIRECCIÓN VISUAL</p>
          <span className="section-index">04 / NOVA VISUAL GUIDE</span>
        </div>

        <div className="visual-guide-heading" data-reveal>
          <h2 id="guide-title">Una imagen puede <span>cambiarlo todo.</span></h2>
          <p>Cuéntanos qué quieres conseguir. Te ayudamos a encontrar el lenguaje visual que mejor presenta tu producto.</p>
        </div>

        <div className="guide-layout">
          <div className="guide-options" data-reveal role="group" aria-label="Selecciona el objetivo de tus fotografías">
            {visualGuideOptions.map((option, index) => {
              const isSelected = option.id === recommendation.id
              return (
                <button
                  className={`guide-option ${isSelected ? 'is-selected' : ''}`}
                  type="button"
                  key={option.id}
                  onClick={() => onSelect(option.id)}
                  aria-pressed={isSelected}
                >
                  <span className="guide-option-image">
                    <img src={option.image} alt={option.imageAlt} loading="lazy" />
                    <span className="guide-option-number">{option.number}</span>
                  </span>
                  <span className="guide-option-copy">
                    <span className="guide-option-title">{option.title}</span>
                    <span className="guide-option-description">{option.shortDescription}</span>
                  </span>
                  <span className="guide-option-indicator" aria-hidden="true">{isSelected ? '✓' : '↗'}</span>
                </button>
              )
            })}
          </div>

          <aside className="guide-result" data-reveal aria-live="polite">
            <div className="guide-result-image">
              <img src={recommendation.image} alt={recommendation.imageAlt} loading="lazy" />
              <span>NOVA VISUAL STUDY / 0{selectedIndex + 1}</span>
            </div>
            <div className="guide-result-content">
              <div className="guide-result-top">
                <span className="guide-result-label">TU PUNTO DE PARTIDA</span>
                <span className="guide-result-index">NOVA / 0{selectedIndex + 1}</span>
              </div>
              <p className="guide-result-kicker">RECOMENDACIÓN INICIAL</p>
              <h3>{recommendation.recommendationTitle}</h3>
              <p className="guide-result-description">{recommendation.recommendation}</p>
              <div className="guide-direction">
                <span className="guide-result-label">DIRECCIÓN VISUAL</span>
                <p>{recommendation.direction}</p>
              </div>
              <div className="guide-deliverables">
                <span className="guide-result-label">PODRÍAMOS TRABAJAR EN</span>
                <ul>
                  {recommendation.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
                </ul>
              </div>
              <a className="button button-primary guide-continue" href="#contacto">
                Trabajemos esta idea <span aria-hidden="true">↗</span>
              </a>
            </div>
          </aside>
        </div>
        <p className="guide-disclaimer">La recomendación es un punto de partida. La propuesta final se definirá según tu producto, tu marca y los objetivos del proyecto.</p>
      </div>
    </section>
  )
}

export default VisualGuide
