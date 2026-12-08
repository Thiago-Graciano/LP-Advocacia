import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/instrument-serif'
import '@fontsource-variable/instrument-sans'
import './styles/global.css'
import { prefersMotion } from './lib/motion'
import App from './App'

document.documentElement.classList.toggle('motion', prefersMotion())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
