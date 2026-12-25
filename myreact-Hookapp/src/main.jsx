import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ClickCounter from './Counter'
import EmojiCounter from './My Mood Weather Widget.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <ClickCounter/>
  <EmojiCounter pic="Cloudy" />
  <EmojiCounter pic="Rainy" />
  <EmojiCounter pic="Sunny" />
  </StrictMode>,
)
