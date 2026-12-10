const projects = [
  {
    number: '01',
    category: 'BELLEZA / CUIDADO PERSONAL',
    title: 'La belleza está en los detalles.',
    image: '/images/portfolio/skincare-products.webp',
    alt: 'Composición editorial de productos para el cuidado de la piel',
    className: 'portfolio-card-tall',
    note: 'TEXTURA / LUZ SUAVE',
  },
  {
    number: '02',
    category: 'FRAGANCIA / STILL LIFE',
    title: 'Un objeto, toda una atmósfera.',
    image: '/images/portfolio/perfume-product.webp',
    alt: 'Frasco de perfume presentado en una composición de estudio',
    className: 'portfolio-card-offset',
    note: 'CONCEPTO / CONTRASTE',
  },
  {
    number: '03',
    category: 'OBJETOS / DISEÑO',
    title: 'Forma, textura y personalidad.',
    image: '/images/portfolio/design-object.webp',
    alt: 'Objeto de diseño fotografiado con una composición minimalista',
    className: 'portfolio-card-wide',
    note: 'STILL LIFE / COMPOSICIÓN',
  },
]

function Portfolio() {
  return (
    <section className="portfolio-section" id="portfolio" data-nav-section aria-labelledby="portfolio-title">
      <div className="section-topline">
        <p className="eyebrow"><span className="eyebrow-dot" /> EXPLORACIONES DE DIRECCIÓN VISUAL</p>
        <span className="section-index">03 / ESTUDIOS CONCEPTUALES</span>
      </div>
      <div className="portfolio-heading" data-reveal>
        <h2 id="portfolio-title">Cada producto merece <span>su propio lenguaje.</span></h2>
        <p>Estas composiciones conceptuales muestran distintas posibilidades de luz, color, composición y textura para presentar productos con intención.</p>
      </div>
      <div className="portfolio-grid">
        {projects.map((project) => (
          <article className={`portfolio-card ${project.className}`} key={project.number} data-reveal>
            <div className="portfolio-image-wrap">
              <img src={project.image} alt={project.alt} loading="lazy" />
              <span className="portfolio-number">Nº {project.number}</span>
              <span className="portfolio-image-note">{project.note}</span>
            </div>
            <div className="portfolio-card-meta">
              <div>
                <p className="portfolio-category">{project.category}</p>
                <h3>{project.title}</h3>
              </div>
              <span className="portfolio-arrow" aria-hidden="true">↗</span>
            </div>
          </article>
        ))}
      </div>
      <p className="portfolio-disclaimer">
        Imágenes de referencia visual. Se utilizan para ilustrar posibles direcciones creativas;
        no representan trabajos realizados para clientes de NOVA.
      </p>
    </section>
  )
}

export default Portfolio
