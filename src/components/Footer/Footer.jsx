import "./Footer.css"

const Footer = () => {
return (
        <footer id="contact" className="footer">
            <div className="footer__container">
                <div className="footer__brand">
                    <p className="footer__logo">Contactame</p>
                </div>

                <div className="footer__links">
                    <h3 className="footer__subtitle">Navegación</h3>
                    <ul className="footer__menu">
                        <li><a href="#navbar">Inicio</a></li>
                        <li><a href="#about">Sobre mí</a></li>
                    </ul>
                </div>

                <div className="footer__social">
                    <h3 className="footer__subtitle">Contacto</h3>
                    <ul className="footer__menu">
                        <li><a href="#" target="_blank" rel="noreferrer">GitHub</a></li>
                        <li><a href="#" target="_blank" rel="noreferrer">LinkedIn</a></li>
                        <li><a href="#">Email</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer
