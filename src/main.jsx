import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App.jsx'
import './styles/index.css'

// ?sheet=components opens the Guided journey component sheet; ?sheet=focus the Focus cards one.
const wantsSheet = import.meta.env.VITE_SHEET === '1' || /sheet=components/.test(window.location.search + window.location.hash)
const wantsFocusSheet = import.meta.env.VITE_SHEET === 'focus' || /sheet=focus/.test(window.location.search + window.location.hash)
const ComponentSheet = wantsFocusSheet
  ? (await import('./features/pine-store/FocusSheet.jsx')).default
  : wantsSheet ? (await import('./features/pine-store/ComponentSheet.jsx')).default : null

const Agentation = import.meta.env.DEV
  ? (await import('agentation')).Agentation
  : null

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {ComponentSheet ? <ComponentSheet /> : <App />}
    {Agentation && <Agentation />}
  </StrictMode>,
)
