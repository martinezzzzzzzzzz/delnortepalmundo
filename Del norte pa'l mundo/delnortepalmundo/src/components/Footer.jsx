import "../styles/Footer.css"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Columna 1: Logo */}
        <div className="footer-logo">
          <img src="/src/assets/Logos/Logo Luis.png" alt="Logo Luis Saldarriaga" />
          <p>Del Norte pa'l Mundo</p>
        </div>

        {/* Columna 2: Navegación */}
        <div className="footer-links">
          <h3>Enlaces</h3>
          <ul>
            <li><a href="/">Inicio</a></li>
            <li><a href="/representados">Representados</a></li>
            <li><a href="/eventos">Eventos</a></li>
            <li><a href="/servicios">Servicios</a></li>
            <li><a href="/contacto">Contacto</a></li>
          </ul>
        </div>

        {/* Columna 3: Contacto */}
        <div className="footer-contact">
          <h3>Contacto</h3>
          <p>Email: contacto@luissaldarriaga.com</p>
          <p>Tel: +57 300 000 0000</p>
          <div className="socials">
            <a href="#">🐦</a>
            <a href="#">📸</a>
            <a href="#">👍</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Luis Saldarriaga. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
