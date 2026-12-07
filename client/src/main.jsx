import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Cartprovide } from '../src/context/CartContext.jsx'


createRoot(document.getElementById('root')).render(
  <Cartprovide>
    <App />
  </Cartprovide>,
)
