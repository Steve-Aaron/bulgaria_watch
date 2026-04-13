import React from 'react'
import ReactDOM from 'react-dom/client'
import { LanguageProvider } from '../context/LanguageContext'
import PageLayout from '../components/PageLayout'
import Privacy from '../pages/Privacy'
import '../index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <PageLayout>
        <Privacy />
      </PageLayout>
    </LanguageProvider>
  </React.StrictMode>,
)
