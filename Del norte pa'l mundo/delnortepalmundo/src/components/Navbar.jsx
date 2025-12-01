import { NavLink } from "react-router-dom"
import "../styles/Navbar.css"
import logoLuis from "../assets/Logos/Logo Luis borde blanco.png" // 👈 Importamos el logo

function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">
        <img src={logoLuis} alt="Logo Luis Saldarriaga" />
      </div>
      <nav>
        <ul>
          <li>
            <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/representados" className={({ isActive }) => (isActive ? "active" : "")}>
              Representados
            </NavLink>
          </li>
          <li>
            <NavLink to="/eventos" className={({ isActive }) => (isActive ? "active" : "")}>
              Eventos
            </NavLink>
          </li>
          <li>
            <NavLink to="/servicios" className={({ isActive }) => (isActive ? "active" : "")}>
              Servicios
            </NavLink>
          </li>
          <li>
            <NavLink to="/contacto" className={({ isActive }) => (isActive ? "active" : "")}>
              Contacto
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
