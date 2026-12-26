import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// This is the entry point Vite loads when you run `npm run dev`.
// 1. ReactDOM creates a "root" linked to the <div id="root"> in index.html.
// 2. BrowserRouter gives every component access to the current URL, so links
//    change the page without the browser ever reloading.
// 3. StrictMode double-invokes some code in development only. It is there to
//    surface bugs early. It does nothing in the production build.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
