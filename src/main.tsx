import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* BrowserRouter: /work/coui 같은 주소를 보고 맞는 페이지를 보여 줘요 */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
