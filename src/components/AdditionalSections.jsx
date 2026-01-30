export default function AdditionalSections({ sections = [], onChange }) {
  const addSection = () => {
    onChange([...sections, { title: "", content: "" }]);
  };

  const updateSection = (index, field, value) => {
    const newSections = [...sections];
    newSections[index][field] = value;
    onChange(newSections);
  };

  const removeSection = (index) => {
    const newSections = sections.filter((_, i) => i !== index);
    onChange(newSections);
  };

  return (
    <div>
      <h3>Additional Sections</h3>
      {sections.length === 0 && <p>No additional sections</p>}
      {sections.map((sec, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Title"
            value={sec.title}
            onChange={e => updateSection(i, "title", e.target.value)}
          />
          <input
            type="text"
            placeholder="Content"
            value={sec.content}
            onChange={e => updateSection(i, "content", e.target.value)}
          />
          <button onClick={() => removeSection(i)}>Remove</button>
        </div>
      ))}
      <button onClick={addSection}>Add Section</button>
    </div>
  );
}
