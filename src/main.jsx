import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// BrowserRouter (clean /projects URL, and it keeps plain #about-style
// in-page anchors free for section scrolling). GitHub Pages serves static
// files only, so a direct link or refresh on /projects would 404 there —
// index.html's 404.html redirect trick (see public/404.html) covers that.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
