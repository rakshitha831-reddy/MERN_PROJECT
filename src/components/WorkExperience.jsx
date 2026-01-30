import { useState } from "react";

export default function WorkExperience({ experiences = [], onChange }) {
  const addExperience = () => {
    onChange([...experiences, { role: "", company: "" }]);
  };

  const updateExperience = (index, field, value) => {
    const newExp = [...experiences];
    newExp[index][field] = value;
    onChange(newExp);
  };

  const removeExperience = (index) => {
    const newExp = experiences.filter((_, i) => i !== index);
    onChange(newExp);
  };

  return (
    <div>
      <h3>Work Experience</h3>
      {experiences.length === 0 && <p>No experience added</p>}

      {experiences.map((exp, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Role"
            value={exp.role}
            onChange={(e) => updateExperience(i, "role", e.target.value)}
          />
          <input
            type="text"
            placeholder="Company"
            value={exp.company}
            onChange={(e) => updateExperience(i, "company", e.target.value)}
          />
          <button onClick={() => removeExperience(i)}>Remove</button>
        </div>
      ))}

      <button onClick={addExperience}>Add Experience</button>
    </div>
  );
}
