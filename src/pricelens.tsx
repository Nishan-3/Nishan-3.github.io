import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { PriceLensPage } from './pages/PriceLensPage'

createRoot(document.getElementById('root')!).render(<StrictMode><PriceLensPage /></StrictMode>)
