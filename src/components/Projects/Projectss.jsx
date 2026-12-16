import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import web4 from "../../assets/web4.png";
import web5 from "../../assets/web5.png";
import web6 from "../../assets/web6.png";
import "./Projects.css";

const imagenesProyectos = [
  {
    id: 1,
    src: web4,
    alt: "Vista previa del proyecto 1",
  },
  {
    id: 2,
    src: web5,
    alt: "Vista previa del proyecto 2",
  },
  {
    id: 3,
    src: web6,
    alt: "Vista previa del proyecto 3",
  },
];

const Projects = () => {
  return (
    <section className="projects" id="proyectos">
      <div className="projects__header">
        <h2 className="projects__title">Mis proyectos de DEV</h2>
        <p className="projects__subtitle">
          Desarrollo Full-Stack y prácticas de Ciberseguridad.
        </p>
      </div>

      <Swiper
        navigation={true}
        loop={true}
        modules={[Navigation]}
        spaceBetween={24}
        slidesPerView={1}
        className="projects__swiper"
      >
        {imagenesProyectos.map((imagen) => (
          <SwiperSlide key={imagen.id} className="projects__slide">
            <figure className="projects__item">
              <img
                src={imagen.src}
                alt={imagen.alt}
                className="projects__image"
              />
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Projects;