import React from 'react'
import ReactDOM from 'react-dom/client'
import { LanguageProvider } from '../context/LanguageContext'
import PageLayout from '../components/PageLayout'
import Report from '../pages/Report'
import '../index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <PageLayout>
        <Report />
      </PageLayout>
    </LanguageProvider>
  </React.StrictMode>,
)
