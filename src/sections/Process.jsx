const steps = [
  {
    number: '01',
    title: 'Nos conocemos',
    tag: 'DISCOVERY',
    description: 'Conversamos sobre tu producto, tu marca y el lugar donde vivirán las imágenes.',
    detail: 'OBJETIVOS / PRODUCTO / CANALES',
  },
  {
    number: '02',
    title: 'Damos forma a la idea',
    tag: 'ART DIRECTION',
    description: 'Definimos concepto, referencias, iluminación, fondos, composición y estilo.',
    detail: 'CONCEPTO / ESTILO / PLAN',
  },
  {
    number: '03',
    title: 'Creamos la imagen',
    tag: 'PRODUCTION',
    description: 'Cuidamos cada toma: luz, materiales, textura y los detalles que hacen único al producto.',
    detail: 'LUZ / FOTOGRAFÍA / DETALLE',
  },
  {
    number: '04',
    title: 'Todo listo para salir',
    tag: 'DELIVERY',
    description: 'Seleccionamos y preparamos los archivos finales para los canales de tu marca.',
    detail: 'SELECCIÓN / EDICIÓN / ENTREGA',
  },
]

function Process() {
  return (
    <section className="process-section" id="proceso" data-nav-section aria-labelledby="process-title">
      <div className="process-inner">
        <div className="section-topline">
          <p className="eyebrow"><span className="eyebrow-dot" /> DE LA IDEA A LA IMAGEN</p>
          <span className="section-index">05 / CÓMO TRABAJAMOS</span>
        </div>
        <div className="process-heading" data-reveal>
          <h2 id="process-title">De la primera idea <span>a la imagen final.</span></h2>
          <p>Un proceso colaborativo, claro y cuidado en cada etapa. Tú conoces el producto; nosotros te ayudamos a mostrar todo lo que puede comunicar.</p>
        </div>
        <div className="process-track" aria-hidden="true"><span /></div>
        <ol className="process-grid">
          {steps.map((step) => (
            <li className="process-card" data-reveal key={step.number}>
              <div className="process-card-top">
                <span className="process-number">{step.number}</span>
                <span className="process-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="process-card-content">
                <p className="process-tag">{step.tag}</p>
                <h3>{step.title}</h3>
                <p className="process-description">{step.description}</p>
              </div>
              <p className="process-detail">{step.detail}</p>
            </li>
          ))}
        </ol>
        <div className="process-note">
          <span className="process-note-mark" aria-hidden="true">✳</span>
          <p>El alcance, los tiempos y los entregables se acuerdan contigo antes de iniciar la producción.</p>
          <a href="#contacto">Empezar un proyecto <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  )
}

export default Process
