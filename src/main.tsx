import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { seedData } from './utils/seedData'
import { buildId } from './pendo-build.js'

// Boot Pendo once with an anonymous visitor. An empty id lets the SDK reuse a
// previously stored visitor if one exists.
pendo.initialize({
  buildId,
  visitor: {
    id: '',
  },
})

// Expose seed function for development
declare global {
  interface Window {
    seedData: () => void;
  }
}
window.seedData = seedData;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
