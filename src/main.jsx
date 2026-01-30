import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import PersonalInfo from './components/PersonalInfo'
import ProfessionalSummary from './components/ProfessionalSummary'
import WorkExperience from './components/WorkExperience'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import AdditionalSections from './components/AdditionalSections'
import ReviewDownload from './components/ReviewDownload'



ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)