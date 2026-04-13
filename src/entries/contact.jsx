import React from 'react'
import ReactDOM from 'react-dom/client'
import { LanguageProvider } from '../context/LanguageContext'
import PageLayout from '../components/PageLayout'
import Contact from '../pages/Contact'
import '../index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <PageLayout>
        <Contact />
      </PageLayout>
    </LanguageProvider>
  </React.StrictMode>,
)
