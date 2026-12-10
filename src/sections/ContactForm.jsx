import { useEffect, useState } from 'react'
import { visualGuideOptions } from '../data/visualGuideOptions.js'
import { formspreeEndpoint } from '../config/contact.js'

const initialValues = {
  name: '',
  email: '',
  brand: '',
  goal: 'catalogo',
  quantity: '',
  message: '',
}

function ContactForm({ selectedGoal, onGoalChange }) {
  const [formValues, setFormValues] = useState({
    ...initialValues,
    goal: selectedGoal,
  })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [privacyAccepted, setPrivacyAccepted] = useState(false)

  useEffect(() => {
    setFormValues((current) => ({ ...current, goal: selectedGoal }))
  }, [selectedGoal])

  function handleChange(event) {
    const { name, value } = event.target
    setFormValues((current) => ({ ...current, [name]: value }))
    setStatus({ type: '', message: '' })

    if (name === 'goal') {
      onGoalChange(value)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) return

    if (!privacyAccepted) {
      setStatus({ type: 'error', message: 'Debes aceptar el aviso de privacidad para enviar tu solicitud.' })
      return
    }

    setIsSubmitting(true)
    setStatus({ type: '', message: '' })

    const selectedOption = visualGuideOptions.find(
      (option) => option.id === formValues.goal,
    )

    const submissionData = new FormData()
    submissionData.append('name', formValues.name.trim())
    submissionData.append('email', formValues.email.trim())
    submissionData.append('brand', formValues.brand.trim())
    submissionData.append('goal', selectedOption?.title ?? formValues.goal)
    submissionData.append('quantity', formValues.quantity || 'Por definir')
    submissionData.append('message', formValues.message.trim())
    submissionData.append('_subject', `Nueva solicitud NOVA Launch — ${formValues.brand.trim()}`)
    submissionData.append('service', 'NOVA Launch')
    submissionData.append('source', 'NOVA Product Studio landing page')
    submissionData.append('privacy_consent', privacyAccepted ? 'Aceptado' : 'No aceptado')

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        body: submissionData,
        headers: {
          Accept: 'application/json',
        },
      })

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        const errorMessage = Array.isArray(result.errors)
          ? result.errors.map((error) => error.message).join(' ')
          : 'No pudimos enviar tu solicitud. Revisa los datos e inténtalo nuevamente.'

        throw new Error(errorMessage)
      }

      setStatus({
        type: 'success',
        message: '¡Gracias por contactar a NOVA! Recibimos tu solicitud y nos pondremos en contacto contigo pronto.',
      })
      setFormValues({
        ...initialValues,
        goal: selectedGoal,
      })
      setPrivacyAccepted(false)
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error
          ? error.message
          : 'Ocurrió un problema de conexión. Inténtalo nuevamente en unos momentos.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="contact-section" id="contacto" data-nav-section aria-labelledby="contact-title">
      <div className="contact-inner">
        <div className="section-topline">
          <p className="eyebrow"><span className="eyebrow-dot" /> HABLEMOS DE TU PRODUCTO</p>
          <span className="section-index">07 / SOLICITA UNA COTIZACIÓN</span>
        </div>

        <div className="contact-layout" data-reveal>
          <div className="contact-intro">
            <p className="contact-pretitle">YOUR NEXT STORY STARTS HERE</p>
            <h2 id="contact-title">Hagamos algo <span>que se vea.</span></h2>
            <p>
              Cuéntanos qué tienes en mente. Revisaremos la información para
              conversar sobre una dirección visual y una propuesta adecuada para tu marca.
            </p>
            <div className="contact-aside-note">
              <span className="contact-aside-mark" aria-hidden="true">✳</span>
              <p>Una buena imagen comienza entendiendo qué quieres comunicar.</p>
            </div>
            <span className="contact-index">NOVA LAUNCH / LET’S MAKE IT MATTER</span>
            <div className="contact-photo-card">
              <img src="/images/contact/contact-still-life.webp" alt="Composición de productos cosméticos en un set de fotografía" loading="lazy" />
              <span>MAKE IT MATTER / NOVA STUDIO</span>
            </div>
          </div>

          <form
          className="contact-form"
          onSubmit={handleSubmit}
          action={formspreeEndpoint}
          method="POST"
        >
          <div className="form-heading">
            <span>CUÉNTANOS SOBRE TU PROYECTO</span>
            <span>FORM / 001</span>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="contact-name">Nombre completo <span>*</span></label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Tu nombre"
                value={formValues.name}
                onChange={handleChange}
                required
                maxLength={100}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Correo electrónico <span>*</span></label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="nombre@empresa.com"
                value={formValues.email}
                onChange={handleChange}
                required
                maxLength={160}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-brand">Nombre de tu marca o negocio <span>*</span></label>
              <input
                id="contact-brand"
                name="brand"
                type="text"
                placeholder="Tu marca"
                value={formValues.brand}
                onChange={handleChange}
                required
                maxLength={120}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-goal">¿Qué tipo de fotografía necesitas? <span>*</span></label>
              <select
                id="contact-goal"
                name="goal"
                value={formValues.goal}
                onChange={handleChange}
                required
              >
                {visualGuideOptions.map((option) => (
                  <option value={option.id} key={option.id}>{option.title}</option>
                ))}
              </select>
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="contact-quantity">¿Cuántos productos necesitas fotografiar?</label>
              <select
                id="contact-quantity"
                name="quantity"
                value={formValues.quantity}
                onChange={handleChange}
              >
                <option value="">Selecciona una cantidad aproximada</option>
                <option value="1 a 5 productos">1 a 5 productos</option>
                <option value="6 a 15 productos">6 a 15 productos</option>
                <option value="16 a 30 productos">16 a 30 productos</option>
                <option value="Más de 30 productos">Más de 30 productos</option>
                <option value="Todavía no lo sé">Todavía no lo sé</option>
              </select>
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="contact-message">Cuéntanos un poco sobre tu proyecto <span>*</span></label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="¿Qué producto tienes? ¿Dónde utilizarás las fotografías? ¿Hay algún estilo que te gustaría explorar?"
                value={formValues.message}
                onChange={handleChange}
                required
                minLength={10}
                maxLength={2000}
              />
            </div>
          </div>

          <div className="form-submit-row">
            <p>Los campos marcados con * son obligatorios.</p>
            <button
              className="button button-primary form-submit"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enviando solicitud…' : 'Enviar solicitud'}
              <span aria-hidden="true">{isSubmitting ? '…' : '↗'}</span>
            </button>
          </div>

          {status.message && (
            <p
              className={`form-status form-status-${status.type}`}
              role={status.type === 'error' ? 'alert' : 'status'}
              aria-live={status.type === 'error' ? 'assertive' : 'polite'}
            >
              {status.message}
            </p>
          )}

          <div className="privacy-consent">
            <input
              id="privacy-consent"
              name="privacyConsent"
              type="checkbox"
              checked={privacyAccepted}
              onChange={(event) => setPrivacyAccepted(event.target.checked)}
              required
            />
            <label htmlFor="privacy-consent">
              He leído y acepto el <a href="#privacidad">aviso de privacidad</a> y autorizo el uso de mis datos para gestionar esta solicitud.
            </label>
          </div>
          <p className="form-privacy">
            Solo utilizaremos la información para responder a tu consulta y gestionar la cotización solicitada.
          </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
