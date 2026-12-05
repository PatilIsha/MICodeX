import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectCoverflow, Mousewheel, Keyboard, A11y } from 'swiper/modules'
import ProjectCard from './ProjectCard'
import { PROJECTS } from '../data/site'

import 'swiper/css'
import 'swiper/css/effect-coverflow'

/**
 * Auto-rotating 3D coverflow carousel with no visible controls: the centre card
 * faces you, its neighbours turn away into the depth.
 * Scroll it with a horizontal trackpad/wheel gesture, drag it, or use arrow keys.
 * `forceToAxis` keeps vertical wheel scrolling with the page instead of the slider.
 */
const ProjectsSlider = () => (
  <div className="mx-slider" data-rv>
    <Swiper
      modules={[Autoplay, EffectCoverflow, Mousewheel, Keyboard, A11y]}
      effect="coverflow"
      coverflowEffect={{ rotate: 24, stretch: 0, depth: 150, modifier: 1, slideShadows: false }}
      centeredSlides
      slideToClickedSlide
      loop
      speed={750}
      spaceBetween={22}
      grabCursor
      keyboard={{ enabled: true }}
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
      {PROJECTS.map((project, i) => (
        <SwiperSlide key={project.title}>
          <ProjectCard project={project} reveal={false} index={i} />
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
)

export default ProjectsSlider
