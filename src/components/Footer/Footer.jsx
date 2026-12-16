import "./Footer.css"
import mail from "../../assets/mail.svg"

const Footer = () => {
    return (
        <footer className="container" id="contact">
            <div className="footer">
                <h2 className="footer__title">Contáctame</h2>
                <div className="footer__icons">
                    <a href="#" class="fa-brands fa-facebook"></a>
                    <a href="#" class="fa-brands fa-square-x-twitter"></a>
                    <a href="#" class="fa-brands fa-github"></a>
                    <a href="#" class="fa-brands fa-square-whatsapp"></a>
                </div>
                <p className="footer__copy">Derechos reservados &copy;</p>
            </div>

            <figure className="footer__img">
                <img src={mail} alt="contacto" className="footer__picture" />
            </figure>
        </footer>
    )
}

export default Footer
