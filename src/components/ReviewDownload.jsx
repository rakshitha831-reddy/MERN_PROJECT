export default function ReviewDownload({ data, showPreview }) {
  if (!showPreview) return <p>Resume preview will appear here after generating.</p>;

  const { personalInfo, summary, experiences, education, skills, projects, certifications, additionalSections } = data;

  return (
    <div className="resume-preview">
      {/* Photo at top */}
      {personalInfo.photo && (
        <img
          src={personalInfo.photo}
          alt="Profile"
          style={{ width: "120px", height: "120px", borderRadius: "50%", display: "block", marginBottom: "10px" }}
        />
      )}

      <h2>{personalInfo.fullName || "Full Name"}</h2>
      <p>{personalInfo.email}</p>
      <p>{personalInfo.phone}</p>
      <p>{personalInfo.location}</p>
      <p>{personalInfo.linkedin}</p>

      <h3>Summary</h3>
      <p>{summary || "No summary added"}</p>

      <h3>Work Experience</h3>
      {experiences.length === 0 ? <p>No experience added</p> : <ul>{experiences.map((exp, i) => <li key={i}>{exp.role} at {exp.company}</li>)}</ul>}

      <h3>Education</h3>
      {education.length === 0 ? <p>No education added</p> : <ul>{education.map((edu, i) => <li key={i}>{edu.degree} at {edu.institution}</li>)}</ul>}

      <h3>Skills</h3>
      {skills.length === 0 ? <p>No skills added</p> : <ul>{skills.map((skill, i) => <li key={i}>{skill}</li>)}</ul>}

      <h3>Projects</h3>
      {projects.length === 0 ? <p>No projects added</p> : <ul>{projects.map((proj, i) => <li key={i}>{proj.name}: {proj.description}</li>)}</ul>}

      <h3>Certifications</h3>
      {certifications.length === 0 ? <p>No certifications added</p> : <ul>{certifications.map((cert, i) => <li key={i}>{cert.name} - {cert.issuer}</li>)}</ul>}

      <h3>Additional Sections</h3>
      {additionalSections.length === 0 ? <p>No additional sections</p> : <ul>{additionalSections.map((sec, i) => <li key={i}>{sec.title}: {sec.content}</li>)}</ul>}
    </div>
  );
}
