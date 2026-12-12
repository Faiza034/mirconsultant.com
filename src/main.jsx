import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { InquiryProvider } from './components/InquiryModal'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <MotionConfig reducedMotion="user"><InquiryProvider><App /></InquiryProvider></MotionConfig>
    </BrowserRouter>
  </StrictMode>,
)
