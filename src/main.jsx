import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Icon font used across the UI
import 'bootstrap-icons/font/bootstrap-icons.css'

// MICodeX Aurora Glass theme — the only stylesheet the site needs
import './styles/MicodexTheme.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
