import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App.jsx'
import './styles/index.css'

// ?sheet=components (or #sheet=components) opens the Pine Store component sheet for review.
const wantsSheet = import.meta.env.VITE_SHEET === '1' || /sheet=components/.test(window.location.search + window.location.hash)
const ComponentSheet = wantsSheet
  ? (await import('./features/pine-store/ComponentSheet.jsx')).default
  : null

const Agentation = import.meta.env.DEV
  ? (await import('agentation')).Agentation
  : null

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {ComponentSheet ? <ComponentSheet /> : <App />}
    {Agentation && <Agentation />}
  </StrictMode>,
)
