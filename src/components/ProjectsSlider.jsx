import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, FreeMode, Mousewheel, Keyboard, A11y } from 'swiper/modules'
import ProjectCard from './ProjectCard'
import { PROJECTS } from '../data/site'

import 'swiper/css'
import 'swiper/css/free-mode'

/**
 * Auto-rotating project carousel with no visible controls.
 * Scroll it with a horizontal trackpad/wheel gesture, drag it, or use arrow keys.
 * `forceToAxis` keeps vertical wheel scrolling with the page instead of the slider.
 */
const ProjectsSlider = () => (
  <div className="mx-slider" data-rv>
    <Swiper
      modules={[Autoplay, FreeMode, Mousewheel, Keyboard, A11y]}
      loop
      speed={750}
      spaceBetween={22}
      grabCursor
      keyboard={{ enabled: true }}
      freeMode={{ enabled: true, sticky: true, momentumBounce: false }}
      mousewheel={{ forceToAxis: true, thresholdDelta: 6 }}
      autoplay={{
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      }}
      breakpoints={{
        0: { slidesPerView: 1 },
        700: { slidesPerView: 2 },
        992: { slidesPerView: 3 }
      }}
    >
      {PROJECTS.map((project) => (
        <SwiperSlide key={project.title}>
          <ProjectCard project={project} reveal={false} />
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
)

export default ProjectsSlider
