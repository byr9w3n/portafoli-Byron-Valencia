import Main from "../Main/Main"
import "./Header.css"

const Header = () => {

return (
    <header>
        <nav className="navbar__container">
            <p className="navbar__logo">Byron Valencia</p>
            <ul className="navbar__menu">
                <li><a href="#">Inicio</a></li>
                <li><a href="#">Sobre Mi</a></li>
                <li><a href="#">Proyectos</a></li>
                <li><a href="#">Experiencia</a></li>
                <li><a href="#">Contacto</a></li>
            </ul>
        </nav>
        <Main />
    </header>
)
}

export default Header

