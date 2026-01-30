export default function ReviewDownload({ data, showPreview }) {
  if (!showPreview) return null;

  const sectionTitleStyle = { color: "black", marginTop: "15px", marginBottom: "5px" };
  const textStyle = { color: "blue", margin: "2px 0" };

  return (
    <div>
      <h2 style={{ color: "black" }}>Resume Preview</h2>

      {/* Personal Info */}
      <div>
        <h3 style={sectionTitleStyle}>Personal Info</h3>
        <p style={textStyle}>Name: {data.personalInfo.fullName}</p>
        <p style={textStyle}>Email: {data.personalInfo.email}</p>
        <p style={textStyle}>Phone: {data.personalInfo.phone}</p>
        <p style={textStyle}>Location: {data.personalInfo.location}</p>
        <p style={textStyle}>LinkedIn: {data.personalInfo.linkedin}</p>
        {data.personalInfo.photo && (
          <img src={data.personalInfo.photo} alt="Profile" width="100" style={{ display: "block", marginTop: "5px" }} />
        )}
      </div>

      {/* Professional Summary */}
      <div>
        <h3 style={sectionTitleStyle}>Professional Summary</h3>
        <p style={textStyle}>{data.summary || "No summary added"}</p>
      </div>

      {/* Work Experience */}
      <div>
        <h3 style={sectionTitleStyle}>Work Experience</h3>
        {data.experiences.length === 0 ? (
          <p style={textStyle}>No experience added</p>
        ) : (
          data.experiences.map((exp, i) => (
            <p style={textStyle} key={i}>
              {exp.role} at {exp.company}
            </p>
          ))
        )}
      </div>

      {/* Education */}
      <div>
        <h3 style={sectionTitleStyle}>Education</h3>
        {data.education.length === 0 ? (
          <p style={textStyle}>No education added</p>
        ) : (
          data.education.map((edu, i) => (
            <p style={textStyle} key={i}>
              {edu.degree} at {edu.institution}
            </p>
          ))
        )}
      </div>

      {/* Skills */}
      <div>
        <h3 style={sectionTitleStyle}>Skills</h3>
        {data.skills.length === 0 ? <p style={textStyle}>No skills added</p> : <p style={textStyle}>{data.skills.join(", ")}</p>}
      </div>

      {/* Projects */}
      <div>
        <h3 style={sectionTitleStyle}>Projects</h3>
        {data.projects.length === 0 ? (
          <p style={textStyle}>No projects added</p>
        ) : (
          data.projects.map((proj, i) => <p style={textStyle} key={i}>{proj.name}</p>)
        )}
      </div>

      {/* Certifications */}
      <div>
        <h3 style={sectionTitleStyle}>Certifications</h3>
        {data.certifications.length === 0 ? (
          <p style={textStyle}>No certifications added</p>
        ) : (
          data.certifications.map((cert, i) => <p style={textStyle} key={i}>{cert.name}</p>)
        )}
      </div>

      {/* Additional Sections */}
      <div>
        <h3 style={sectionTitleStyle}>Additional Sections</h3>
        {data.additionalSections.length === 0 ? (
          <p style={textStyle}>No additional sections</p>
        ) : (
          data.additionalSections.map((section, i) => (
            <p style={textStyle} key={i}>
              {section.title}: {section.content}
            </p>
          ))
        )}
      </div>
    </div>
  );
}
