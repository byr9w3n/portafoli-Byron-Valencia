import "./About.css";

import girl from "../../assets/girl.svg";

const About = () => {
return (
        <section className="about">

            <div className="about__content">
                <h2 className="about__title">Acerca de mi</h2>

                <p className="about__paragraph">
                    Soy desarralldor Full-Stack, y estudiante primerizo en Ciber seguridad
                </p>

                <p className="about__paragraph">
                    Actualemente estudiante en la universidad de la EPN
                </p>

                <a href="#" className="btn btn_light"></a>
            </div>

            <figure className="about__figure">
                <img src={girl} alt="developer" className="about__picture"/>
            </figure>

        </section>
    )
}

export default About
