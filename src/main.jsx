import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// Imported here and not in index.css: Tailwind's PostCSS plugin breaks the font file URLs
import '@fontsource-variable/archivo/wdth.css'
import { GesApp } from './GesApp.jsx'
import ScrollToAnchor from './ScrollToAnchor.jsx'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToAnchor/>
      <GesApp/>
    </BrowserRouter>
  </React.StrictMode>,
)
