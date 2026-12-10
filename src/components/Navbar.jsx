import { useState } from 'react'

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="NOVA Product Studio, inicio">
      <span className="brand-symbol" aria-hidden="true">N</span>
      <span className="brand-wordmark">NOVA<span className="brand-registered">®</span></span>
    </a>
  )
}

const navigation = [
  { href: '#beneficios', label: 'El servicio', id: 'beneficios' },
  { href: '#portfolio', label: 'Portfolio', id: 'portfolio' },
  { href: '#experiencia', label: 'Experiencia', id: 'experiencia' },
  { href: '#orientador', label: 'Encuentra tu estilo', id: 'orientador' },
  { href: '#proceso', label: 'Proceso', id: 'proceso' },
]

function Navbar({ activeSection = '', isScrolled = false }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="header-inner">
        <Brand />
        <p className="header-descriptor">PRODUCT PHOTOGRAPHY / CREATIVE STUDIO</p>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav className="main-nav" id="main-navigation" aria-label="Navegación principal">
          {navigation.map((item) => (
            <a
              href={item.href}
              key={item.id}
              className={activeSection === item.id ? 'is-active' : ''}
              aria-current={activeSection === item.id ? 'location' : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#contacto" onClick={closeMenu}>Hablemos <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  )
}

export default Navbar
