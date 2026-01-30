export default function Skills({ skills = [], onChange }) {
  const addSkill = () => {
    onChange([...skills, ""]);
  };

  const updateSkill = (index, value) => {
    const newSkills = [...skills];
    newSkills[index] = value;
    onChange(newSkills);
  };

  const removeSkill = (index) => {
    const newSkills = skills.filter((_, i) => i !== index);
    onChange(newSkills);
  };

  return (
    <div>
      <h3>Skills</h3>
      {skills.length === 0 && <p>No skills added</p>}
      {skills.map((skill, i) => (
        <div key={i}>
          <input
            type="text"
            placeholder="Skill"
            value={skill}
            onChange={e => updateSkill(i, e.target.value)}
          />
          <button onClick={() => removeSkill(i)}>Remove</button>
        </div>
      ))}
      <button onClick={addSkill}>Add Skill</button>
    </div>
  );
}
