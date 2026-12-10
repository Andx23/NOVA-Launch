const questions = [
  {
    question: '¿Qué incluye el servicio NOVA Launch?',
    answer: 'El servicio se define según las necesidades de cada proyecto. Podemos trabajar la dirección visual, la fotografía de producto y la preparación de imágenes para los canales que necesites. Los entregables concretos se detallan en la cotización.',
  },
  {
    question: '¿Qué tipo de productos pueden fotografiar?',
    answer: 'Podemos evaluar productos de distintas categorías, como belleza, cuidado personal, fragancias, alimentos, accesorios y objetos de diseño. En la primera conversación revisamos el producto y sus características para confirmar el enfoque adecuado.',
  },
  {
    question: '¿Puedo solicitar imágenes para mi tienda online y mis redes sociales?',
    answer: 'Sí. Podemos planificar fotografías para fichas de producto, catálogos y contenido social. Los formatos y las cantidades se acuerdan de acuerdo con los canales en los que publicarás.',
  },
  {
    question: '¿Necesito tener una idea visual definida?',
    answer: 'No es necesario. Puedes contarnos qué vendes, a quién quieres llegar y qué objetivo tienes. NOVA Visual Guide también puede ayudarte a identificar un punto de partida para la dirección fotográfica.',
  },
  {
    question: '¿Cómo solicito una cotización?',
    answer: 'Puedes completar el formulario de contacto con los datos de tu marca, una descripción del producto y el tipo de fotografía que buscas. Revisaremos la información para preparar una propuesta acorde con tu proyecto.',
  },
]

function FAQ() {
  return (
    <section className="faq-section" id="faq" data-nav-section aria-labelledby="faq-title">
      <div className="faq-inner">
        <div className="section-topline">
          <p className="eyebrow"><span className="eyebrow-dot" /> ANTES DE EMPEZAR</p>
          <span className="section-index">06 / PREGUNTAS FRECUENTES</span>
        </div>
        <div className="faq-layout" data-reveal>
          <div className="faq-intro">
            <p className="faq-pretitle">GOOD TO KNOW / NOVA LAUNCH</p>
            <h2 id="faq-title">Todo claro. <span>Desde el principio.</span></h2>
            <p>Queremos que tengas toda la información para dar el siguiente paso con confianza. Aquí respondemos algunas preguntas habituales.</p>
            <a className="faq-contact-link" href="#contacto">¿Tienes otra pregunta? Hablemos <span aria-hidden="true">↗</span></a>
            <div className="faq-big-index">06<span>/07</span></div>
          </div>
          <div className="faq-list">
            {questions.map((item, index) => (
              <details className="faq-item" key={item.question}>
                <summary>
                  <span className="faq-number">0{index + 1}</span>
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-toggle" aria-hidden="true">+</span>
                </summary>
                <div className="faq-answer"><p>{item.answer}</p></div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
