export default function Education({ education = [], onChange }) {
  const addEducation = () => {
    onChange([...education, { degree: "", institution: "" }]);
  };

  const updateEducation = (index, field, value) => {
    const newEdu = [...education];
    newEdu[index][field] = value;
    onChange(newEdu);
  };

  const removeEducation = (index) => {
    const newEdu = education.filter((_, i) => i !== index);
    onChange(newEdu);
  };

  return (
    <div>
      <h3>Education</h3>
      {education.length === 0 && <p>No education added</p>}
      {education.map((edu, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Degree"
            value={edu.degree}
            onChange={e => updateEducation(i, "degree", e.target.value)}
          />
          <input
            type="text"
            placeholder="Institution"
            value={edu.institution}
            onChange={e => updateEducation(i, "institution", e.target.value)}
          />
          <button onClick={() => removeEducation(i)}>Remove</button>
        </div>
      ))}
      <button onClick={addEducation}>Add Education</button>
    </div>
  );
}
