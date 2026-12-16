import Main from "../Main/Main"
import "./Header.css"
import { Link } from "react-router"
const Header = () => {

return (
    <header>
        <nav className="navbar__container">
            <p className="navbar__logo">Byron Valencia</p>
            <ul className="navbar__menu">
                <li><a href="#inicio">Inicio</a></li>
                <li><a href="#sobremi">Sobre Mi</a></li>
                <li><a href="#proyectos">Proyectos</a></li>
                <li><a href="#experiencia">Experiencia</a></li>
                <li><a href="#contact">Contacto</a></li>

                <Link to="/login">Ingresar</Link>
                <Link to="/register">Registrar</Link>
            </ul>
        </nav>
        <Main />
    </header>
)
}

export default Header

