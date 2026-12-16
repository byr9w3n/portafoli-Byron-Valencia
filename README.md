# Guía Rápida: Implementación de Swiper en React

Este documento resume los pasos clave y consideraciones técnicas para integrar y personalizar un carrusel con la librería **Swiper** en proyectos de React.

---

## 1. Instalación

Instala la librería desde la terminal en la raíz de tu proyecto:

```bash
npm install swiper
```

---

## 2. Importaciones Obligatorias

Para que el carrusel y sus controles funcionen correctamente, debes importar tres elementos clave en tu componente:

1. **Componentes base:** `Swiper` (contenedor) y `SwiperSlide` (cada diapositiva).
2. **Módulos funcionales:** Por ejemplo, `Navigation` para las flechas.
3. **Hojas de estilo de Swiper:** El CSS base y el CSS específico de cada módulo que utilices.

```jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

// Estilos obligatorios (el orden importa: primero los de Swiper, luego tu CSS)
import "swiper/css";
import "swiper/css/navigation";
import "./Projects.css";
```

---

## 3. Estructura del Componente

Configura el contenedor `<Swiper>` pasando los módulos en la prop `modules` y activando las opciones deseadas:

```jsx
<Swiper
  modules={[Navigation]} // Registra los módulos importados
  navigation={true}      // Habilita las flechas de navegación
  loop={true}            // Permite el desplazamiento infinito
  spaceBetween={24}      // Espacio en píxeles entre slides
  slidesPerView={1}      // Cantidad de slides visibles a la vez
  className="projects__swiper"
>
  {imagenesProyectos.map((imagen) => (
    <SwiperSlide key={imagen.id} className="projects__slide">
      <img src={imagen.src} alt={imagen.alt} />
    </SwiperSlide>
  ))}
</Swiper>
```

---

## 4. Consideraciones de CSS y Personalización

Para evitar conflictos visuales y adaptar el diseño a tu proyecto, ten en cuenta lo siguiente:

* **Variables CSS nativas:** Swiper permite cambiar colores y tamaños fácilmente redefiniendo sus variables dentro de tu clase contenedora:
  ```css
  .projects__swiper {
    --swiper-navigation-size: 20px;
    --swiper-navigation-color: #ffffff;
    --swiper-theme-color: #ffffff;
  }
  ```
* **Desbordamiento y bordes redondeados:** Usa `overflow: hidden` y `border-radius` en `.projects__swiper` para recortar las imágenes que sobresalgan durante las transiciones.
* **Proporción de imágenes:** Utiliza `aspect-ratio: 16 / 10` junto con `object-fit: cover` y `object-position: top` en las imágenes para mantener un tamaño uniforme sin deformarlas (ideal para capturas de pantalla web).
* **Personalización de botones:** Sobrescribe `.swiper-button-prev` y `.swiper-button-next` usando especificidad (ej. `.projects__swiper .swiper-button-prev`) para modificar su fondo, forma circular (`border-radius: 50%`) y posición (`left` / `right`).

---

## 5. Checklist de Errores Comunes

* **¿No aparecen las flechas?** Verifica que hayas importado tanto el módulo `Navigation` como su hoja de estilos `swiper/css/navigation`.
* **¿Tus estilos CSS no se aplican?** Asegúrate de importar tu archivo `.css` personalizado **después** de los archivos CSS de Swiper.
* **¿El `loop` falla o da advertencias?** Asegúrate de tener suficientes elementos en tu arreglo (generalmente el doble de `slidesPerView`, es decir, mínimo 2 o 3 imágenes si muestras 1 a la vez).


<img width="1920" height="2574" alt="image" src="https://github.com/user-attachments/assets/e1ba325f-532e-45e2-845b-068962e53326" />

