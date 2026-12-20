import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

try {
  if (localStorage.getItem('lr-theme') === 'light') {
    document.documentElement.dataset.theme = 'light'
  } else {
    document.documentElement.dataset.theme = 'dark'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#0e0f0d')
  }
} catch { document.documentElement.dataset.theme = 'dark' }

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
