export default function Projects({ projects = [], onChange }) {
  const addProject = () => {
    onChange([...projects, { name: "", description: "" }]);
  };

  const updateProject = (index, field, value) => {
    const newProjects = [...projects];
    newProjects[index][field] = value;
    onChange(newProjects);
  };

  const removeProject = (index) => {
    const newProjects = projects.filter((_, i) => i !== index);
    onChange(newProjects);
  };

  return (
    <div>
      <h3>Projects</h3>
      {projects.length === 0 && <p>No projects added</p>}
      {projects.map((proj, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Project Name"
            value={proj.name}
            onChange={e => updateProject(i, "name", e.target.value)}
          />
          <input
            type="text"
            placeholder="Description"
            value={proj.description}
            onChange={e => updateProject(i, "description", e.target.value)}
          />
          <button onClick={() => removeProject(i)}>Remove</button>
        </div>
      ))}
      <button onClick={addProject}>Add Project</button>
    </div>
  );
}
