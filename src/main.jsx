import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import ContextShare from './contextAPI/ContextShare.jsx'
import RouteGuard from './contextAPI/RouteGuard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId="863711205881-imcheun1gbm13go7k7g3b5kbigolik05.apps.googleusercontent.com">
       <ContextShare>
         <RouteGuard>
          <App />
         </RouteGuard>
       </ContextShare>
      </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>
)