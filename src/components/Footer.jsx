function Brand() {
  return (
    <a className="brand footer-brand" href="#inicio" aria-label="NOVA Product Studio, volver al inicio">
      <span className="brand-symbol" aria-hidden="true">N</span>
      <span className="brand-wordmark">NOVA<span className="brand-registered">®</span></span>
    </a>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-column">
          <Brand />
          <span className="footer-location">PRODUCT PHOTOGRAPHY / CREATIVE STUDIO</span>
        </div>
        <p className="footer-statement">Imágenes con intención.<br /><span>Productos que dejan huella.</span></p>
        <a className="footer-contact-link" href="#contacto">Hablemos de tu proyecto <span aria-hidden="true">↗</span></a>
      </div>
      <div className="footer-privacy" id="privacidad">
        <details>
          <summary>Aviso de privacidad y tratamiento de datos <span aria-hidden="true">＋</span></summary>
          <div className="footer-privacy-content">
            <p><strong>Responsable:</strong> NOVA Product Studio (proyecto demostrativo).</p>
            <p><strong>Finalidad:</strong> los datos que compartas en el formulario —nombre, correo electrónico, marca, objetivo fotográfico, cantidad aproximada y mensaje— se utilizarán para responder tu consulta, preparar una posible cotización y dar seguimiento a la solicitud que tú iniciaste.</p>
            <p><strong>Envío del formulario:</strong> la información se transmite mediante Formspree, un proveedor externo que procesa el envío del formulario. Al enviar tus datos, también intervienen sus sistemas y sus políticas de privacidad.</p>
            <p><strong>Decisión voluntaria:</strong> puedes decidir no enviar el formulario. En ese caso, no recibiremos la información a través de esta página.</p>
            <p><strong>Consultas sobre tus datos:</strong> antes de publicar esta página como servicio comercial, el responsable del sitio debe completar y publicar sus datos de identificación y contacto, los canales para ejercer los derechos aplicables, los plazos de conservación y la política integral de tratamiento de datos correspondiente a su operación.</p>
            <p><a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noreferrer">Consultar la política de privacidad de Formspree ↗</a></p>
            <p className="footer-privacy-note">Aviso informativo de esta demostración. No sustituye una política legal revisada ni debe considerarse garantía de cumplimiento normativo.</p>
          </div>
        </details>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} NOVA PRODUCT STUDIO</span>
        <span>BOGOTÁ / COLOMBIA</span>
        <a href="#inicio">VOLVER ARRIBA ↑</a>
      </div>
    </footer>
  )
}

export default Footer
