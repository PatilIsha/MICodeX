import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Import CSS
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'aos/dist/aos.css'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import './styles/main.css'
import './styles/Header.css'
import './styles/About.css'
import './styles/Expertise.css'
import './styles/Services.css'
import './styles/NavbarFix.css'
import './styles/Footer.css'
import './styles/ThemeToggle.css'
import './styles/BookConsultation.css'
import './styles/Projects.css'
import './styles/Responsive.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
