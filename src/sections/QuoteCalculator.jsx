import { useMemo, useState } from 'react'
import { pricingOptions, formatCOP } from '../data/pricing.js'

const ADD_ONS = [
  { id: 'retouch', label: 'Retoque avanzado', description: 'Acabados y correcciones adicionales', price: 75000 },
  { id: 'styling', label: 'Styling de producto', description: 'Elementos y composición de ambientación', price: 95000 },
]

function QuoteCalculator({ selectedGoal, onSelect, onQuoteChange }) {
  const [quantity, setQuantity] = useState('5')
  const [addons, setAddons] = useState([])
  const [rush, setRush] = useState(false)
  const selectedPackage = pricingOptions.find((item) => item.id === selectedGoal) ?? pricingOptions[0]
  const count = Math.min(100, Math.max(1, Number(quantity) || selectedPackage.includedPhotos))

  const quote = useMemo(() => {
    const extraPhotos = Math.max(0, count - selectedPackage.includedPhotos)
    const addOnTotal = ADD_ONS
      .filter((item) => addons.includes(item.id))
      .reduce((total, item) => total + item.price, 0)
    const subtotal = selectedPackage.price + extraPhotos * selectedPackage.extraPhoto + addOnTotal
    const rushTotal = rush ? Math.round(subtotal * 0.2) : 0
    return {
      service: selectedPackage.name,
      serviceId: selectedPackage.id,
      quantity: count,
      includedPhotos: selectedPackage.includedPhotos,
      extraPhotos,
      addons: ADD_ONS.filter((item) => addons.includes(item.id)),
      rush,
      subtotal,
      rushTotal,
      total: subtotal + rushTotal,
    }
  }, [selectedPackage, count, addons, rush])

  function handleAddonChange(id) {
    setAddons((current) => current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id])
  }

  const quoteSummary = [
    `Servicio: ${quote.service}`,
    `Cantidad: ${quote.quantity} fotografías`,
    `Fotografías adicionales: ${quote.extraPhotos}`,
    `Adicionales: ${quote.addons.length ? quote.addons.map((item) => item.label).join(', ') : 'Ninguno'}`,
    `Entrega prioritaria: ${quote.rush ? 'Sí' : 'No'}`,
    `Total estimado: ${formatCOP(quote.total)} COP`,
    'Este presupuesto es una simulación conceptual y no constituye una oferta comercial.',
  ].join('\n')

  return (
    <section className="quote-section" id="cotizador" data-nav-section aria-labelledby="quote-title">
      <div className="quote-inner">
        <div className="section-topline">
          <p className="eyebrow"><span className="eyebrow-dot" /> TU PROYECTO, TU INVERSIÓN</p>
          <span className="section-index">05 / COTIZADOR INTERACTIVO</span>
        </div>
        <div className="quote-heading" data-reveal>
          <div>
            <p className="quote-kicker">NOVA / ESTIMADOR DE PROYECTO</p>
            <h2 id="quote-title">Una idea clara.<br /><span>Un presupuesto estimado.</span></h2>
          </div>
          <p>Configura una propuesta de ejemplo y descubre cómo podría estructurarse una cotización para tu producto.</p>
        </div>

        <div className="quote-demo-note">
          <span aria-hidden="true">✳</span>
          <p><strong>Modo demostración:</strong> todos los paquetes y precios son ficticios y se utilizan únicamente para mostrar la experiencia comercial de NOVA Launch.</p>
        </div>

        <div className="quote-layout">
          <div className="quote-controls">
            <fieldset className="quote-fieldset">
              <legend>01 / Elige el tipo de fotografía</legend>
              <div className="quote-package-grid">
                {pricingOptions.map((item) => (
                  <button
                    className={`quote-package ${selectedGoal === item.id ? 'is-selected' : ''}`}
                    type="button"
                    key={item.id}
                    onClick={() => onSelect(item.id)}
                    aria-pressed={selectedGoal === item.id}
                  >
                    <span className="quote-package-top"><span>{item.number}</span><span>{selectedGoal === item.id ? '✓' : '↗'}</span></span>
                    <strong>{item.name}</strong>
                    <span className="quote-package-description">{item.description}</span>
                    <span className="quote-package-price">{formatCOP(item.price)}</span>
                    <span className="quote-package-includes">Incluye {item.includedPhotos} fotografías</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="quote-fieldset">
              <label htmlFor="quote-quantity">02 / ¿Cuántas fotografías necesitas?</label>
              <div className="quote-quantity-row">
                <input
                  id="quote-quantity"
                  type="number"
                  min="1"
                  max="100"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                />
                <span>fotografías finales</span>
              </div>
              <p className="quote-helper">El paquete incluye {selectedPackage.includedPhotos}. Cada fotografía adicional cuesta {formatCOP(selectedPackage.extraPhoto)}.</p>
            </div>

            <fieldset className="quote-fieldset">
              <legend>03 / Personaliza tu propuesta</legend>
              <div className="quote-addon-list">
                {ADD_ONS.map((item) => (
                  <label className="quote-addon" key={item.id}>
                    <input type="checkbox" checked={addons.includes(item.id)} onChange={() => handleAddonChange(item.id)} />
                    <span className="quote-addon-copy"><strong>{item.label}</strong><small>{item.description}</small></span>
                    <span className="quote-addon-price">+{formatCOP(item.price)}</span>
                  </label>
                ))}
                <label className="quote-addon">
                  <input type="checkbox" checked={rush} onChange={(event) => setRush(event.target.checked)} />
                  <span className="quote-addon-copy"><strong>Entrega prioritaria</strong><small>Recargo simulado del 20% sobre el subtotal</small></span>
                  <span className="quote-addon-price">+20%</span>
                </label>
              </div>
            </fieldset>
          </div>

          <aside className="quote-summary" aria-live="polite">
            <div className="quote-summary-top"><span>ESTIMACIÓN NOVA</span><span>DEMO / 001</span></div>
            <p className="quote-summary-label">INVERSIÓN ESTIMADA</p>
            <p className="quote-total">{formatCOP(quote.total)}</p>
            <span className="quote-tax-note">COP · Valor ficticio de demostración</span>
            <div className="quote-summary-lines">
              <div><span>{selectedPackage.name}</span><strong>{formatCOP(selectedPackage.price)}</strong></div>
              <div><span>{quote.extraPhotos} fotografías adicionales</span><strong>{formatCOP(quote.extraPhotos * selectedPackage.extraPhoto)}</strong></div>
              {quote.addons.map((item) => <div key={item.id}><span>{item.label}</span><strong>{formatCOP(item.price)}</strong></div>)}
              {rush && <div><span>Entrega prioritaria (20%)</span><strong>{formatCOP(quote.rushTotal)}</strong></div>}
            </div>
            <button className="button button-primary quote-cta" type="button" onClick={() => {
              onQuoteChange({ ...quote, summary: quoteSummary })
              document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              Continuar con esta cotización <span aria-hidden="true">↗</span>
            </button>
            <p className="quote-disclaimer">El importe es orientativo y forma parte de una simulación. No se realiza ninguna compra ni contratación.</p>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default QuoteCalculator
