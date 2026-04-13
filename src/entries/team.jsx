import React from 'react'
import ReactDOM from 'react-dom/client'
import { LanguageProvider } from '../context/LanguageContext'
import PageLayout from '../components/PageLayout'
import Team from '../pages/Team'
import '../index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <PageLayout>
        <Team />
      </PageLayout>
    </LanguageProvider>
  </React.StrictMode>,
)
