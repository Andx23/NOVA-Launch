const benefits = [
  {
    number: '01',
    title: 'Una primera impresión que cuenta',
    description:
      'Presenta cada producto con imágenes cuidadas que transmiten calidad y ayudan a captar la atención desde el primer vistazo.',
    tag: 'PRESENCIA DE MARCA',
  },
  {
    number: '02',
    title: 'Contenido pensado para cada canal',
    description:
      'Prepara fotografías para fichas de producto, redes sociales y piezas de comunicación sin perder coherencia visual.',
    tag: 'VERSATILIDAD',
  },
  {
    number: '03',
    title: 'Una historia visual consistente',
    description:
      'Construye una presentación más uniforme de tu catálogo con atención a la luz, el encuadre, el color y los detalles.',
    tag: 'CONSISTENCIA',
  },
]

function Benefits() {
  return (
    <section className="benefits-section" id="beneficios" data-nav-section aria-labelledby="benefits-title">
      <div className="benefits-topline">
        <p className="eyebrow"><span className="eyebrow-dot" /> EL VALOR DE UNA BUENA IMAGEN</p>
        <span className="section-index">02 / POR QUÉ NOVA</span>
      </div>

      <div className="benefits-heading">
        <h2 id="benefits-title">
          <span className="benefits-line">No se trata solo de</span>
          <span className="benefits-line">mostrarlo. <em>Se trata</em></span>
          <span className="benefits-line"><em>de hacerlo</em></span>
          <span className="benefits-line"><em>memorable.</em></span>
        </h2>
        <p>Una fotografía bien pensada ayuda a comunicar lo que hace especial a tu producto antes de que alguien lea una sola línea.</p>
      </div>

      <div className="benefit-grid">
        {benefits.map((benefit) => (
          <article className="benefit-card" key={benefit.number}>
            <div className="benefit-card-top">
              <span>{benefit.number}</span>
              <span className="benefit-mark" aria-hidden="true">↗</span>
            </div>
            <div className="benefit-card-content">
              <p className="benefit-tag">{benefit.tag}</p>
              <h3>{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Benefits
