import React from 'react'
import ReactDOM from 'react-dom/client'
import { LanguageProvider } from '../context/LanguageContext'
import PageLayout from '../components/PageLayout'
import About from '../pages/About'
import '../index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <PageLayout>
        <About />
      </PageLayout>
    </LanguageProvider>
  </React.StrictMode>,
)
