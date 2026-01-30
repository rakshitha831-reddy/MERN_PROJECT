export default function WorkExperience({ experiences = [], onChange }) {
  const addExperience = () => {
    onChange([...experiences, { role: "", company: "" }]);
  };

  const updateExperience = (index, field, value) => {
    const newExp = [...experiences];
    newExp[index][field] = value;
    onChange(newExp);
  };

  return (
    <div>
      <h3>Work Experience</h3>
      {experiences.map((exp, i) => (
        <div key={i}>
          <input
            type="text"
            placeholder="Role"
            value={exp.role || ""}
            onChange={e => updateExperience(i, "role", e.target.value)}
          />
          <input
            type="text"
            placeholder="Company"
            value={exp.company || ""}
            onChange={e => updateExperience(i, "company", e.target.value)}
          />
        </div>
      ))}
      <button onClick={addExperience}>Add Experience</button>
    </div>
  );
}
