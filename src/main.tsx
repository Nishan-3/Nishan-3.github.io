import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// The previous home page is still in pages/HomePage. To go back to it, import and render that instead.
import { TimelinePage } from './pages/TimelinePage'

createRoot(document.getElementById('root')!).render(<StrictMode><TimelinePage /></StrictMode>)
