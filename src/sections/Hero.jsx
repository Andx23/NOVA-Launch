const heroImage =
  '/images/hero/perfume-hero.webp'

function Hero() {
  return (
    <>
      <section className="hero-section" data-nav-section aria-labelledby="hero-title">
        <img className="hero-background" src={heroImage} alt="Fotografía editorial de una fragancia en un set de estudio" fetchPriority="high" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-eyebrow"><span /> NOVA PRODUCT STUDIO <i>/</i> PRESENTA</p>
          <h1 id="hero-title">Haz que tu producto <em>sea imposible de ignorar.</em></h1>
          <div className="hero-bottom">
            <div>
              <p className="hero-description">
                Fotografía profesional de producto para marcas que quieren destacar,
                conectar y vender con una imagen a la altura de lo que ofrecen.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contacto">Descubre NOVA Launch <span aria-hidden="true">↗</span></a>
                <a className="hero-text-link" href="#portfolio">Explorar direcciones visuales <span aria-hidden="true">↓</span></a>
              </div>
            </div>
          </div>
          <div className="hero-meta">
            <span>01 — IMÁGENES CON INTENCIÓN</span>
            <span>HECHO PARA MARCAS EN MOVIMIENTO</span>
            <span className="hero-scroll">DESLIZA PARA EXPLORAR ↓</span>
          </div>
        </div>
        <div className="hero-vertical-note">PRODUCT STORIES / NOVA LAUNCH / 2026</div>
      </section>

      <section className="intro-band" id="propuesta" aria-labelledby="intro-title">
        <p className="eyebrow"><span className="eyebrow-dot" /> CONOCE NOVA LAUNCH</p>
        <div className="intro-band-content">
          <h2 id="intro-title">Tu producto tiene algo que contar. <span>Hagamos que se vea.</span></h2>
          <p>
            Creamos imágenes cuidadas y estratégicas para presentar tus productos
            en tiendas online, redes sociales y campañas de lanzamiento.
          </p>
        </div>
        <div className="intro-orbit-visual" aria-hidden="true">
          <img src="/images/hero/skincare-detail.webp" alt="" loading="lazy" />
        </div>
        <div className="intro-band-bottom">
          <span>NOVA LAUNCH / 001</span>
          <span>IMAGEN · IDENTIDAD · CONEXIÓN</span>
        </div>
      </section>
    </>
  )
}

export default Hero
