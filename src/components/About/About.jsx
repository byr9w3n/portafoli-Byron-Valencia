import "./About.css";
import girl from "../../assets/girl.svg";

const About = () => {
  return (
    <section className="about">
      <div className="about__content">
        <h2 className="about__title">Acerca de mí</h2>

        <p className="about__paragraph">
          Soy desarrollador Full-Stack y estudiante primerizo en Ciberseguridad.
        </p>

        <p className="about__paragraph">
          Actualmente estudiante en la universidad de la EPN.
        </p>

        <a href="#proyectos" className="btn btn_light">
          Ver proyectos
        </a>
      </div>

      <figure className="about__figure">
        <img src={girl} alt="developer" className="about__picture" />
      </figure>
    </section>
  );
};

export default About;