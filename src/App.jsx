import { useState } from "react";
import Header from "./components/Header";
import PersonalInfo from "./components/PersonalInfo";
import ProfessionalSummary from "./components/ProfessionalSummary";
import WorkExperience from "./components/WorkExperience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import AdditionalSections from "./components/AdditionalSections";
import ReviewDownload from "./components/ReviewDownload";
import "./App.css";

function App() {
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      photo: "", // uploaded photo base64
    },
    summary: "",
    experiences: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    additionalSections: [],
  });

  const [showPreview, setShowPreview] = useState(false);

  // Handlers
  const updatePersonalInfo = (field, value) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value,
      },
    }));
  };
  const updateSummary = (value) => setResumeData((prev) => ({ ...prev, summary: value }));
  const updateExperiences = (experiences) => setResumeData((prev) => ({ ...prev, experiences }));
  const updateEducation = (education) => setResumeData((prev) => ({ ...prev, education }));
  const updateSkills = (skills) => setResumeData((prev) => ({ ...prev, skills }));
  const updateProjects = (projects) => setResumeData((prev) => ({ ...prev, projects }));
  const updateCertifications = (certifications) => setResumeData((prev) => ({ ...prev, certifications }));
  const updateAdditionalSections = (sections) => setResumeData((prev) => ({ ...prev, additionalSections: sections }));

  const generateResume = () => setShowPreview(true);

  const clearForm = () => {
    if (window.confirm("Are you sure you want to clear all data?")) {
      setResumeData({
        personalInfo: { fullName: "", email: "", phone: "", location: "", linkedin: "", photo: "" },
        summary: "",
        experiences: [],
        education: [],
        skills: [],
        projects: [],
        certifications: [],
        additionalSections: [],
      });
      setShowPreview(false);
    }
  };

  const downloadPDF = () => {
    if (!showPreview) {
      alert("Please generate your resume first!");
      return;
    }
    window.print();
  };

  return (
    <div className="app">
      <Header />

      <div className="main-content">
        {/* Left: Form */}
        <div className="form-section">
          <h2>Your Information</h2>

          <PersonalInfo data={resumeData.personalInfo} onChange={updatePersonalInfo} />

          <ProfessionalSummary value={resumeData.summary} onChange={updateSummary} />

          <WorkExperience experiences={resumeData.experiences} onChange={updateExperiences} />

          <Education education={resumeData.education} onChange={updateEducation} />

          <Skills skills={resumeData.skills} onChange={updateSkills} />

          <Projects projects={resumeData.projects} onChange={updateProjects} />

          <Certifications certifications={resumeData.certifications} onChange={updateCertifications} />

          <AdditionalSections sections={resumeData.additionalSections} onChange={updateAdditionalSections} />

          <div className="action-buttons">
            <button onClick={generateResume} className="primary-btn">Generate Resume</button>
            <button onClick={downloadPDF} className="secondary-btn">Download PDF</button>
            <button onClick={clearForm} className="secondary-btn">Clear All</button>
          </div>
        </div>

        {/* Right: Preview */}
        <div className="preview-section">
          <h2>Preview</h2>
          <ReviewDownload data={resumeData} showPreview={showPreview} />
        </div>
      </div>
    </div>
  );
}

export default App;
