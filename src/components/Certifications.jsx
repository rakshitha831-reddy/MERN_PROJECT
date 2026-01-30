export default function Certifications({ certifications = [], onChange }) {
  const addCertification = () => {
    onChange([...certifications, { name: "", issuer: "" }]);
  };

  const updateCertification = (index, field, value) => {
    const newCerts = [...certifications];
    newCerts[index][field] = value;
    onChange(newCerts);
  };

  const removeCertification = (index) => {
    const newCerts = certifications.filter((_, i) => i !== index);
    onChange(newCerts);
  };

  return (
    <div>
      <h3>Certifications</h3>
      {certifications.length === 0 && <p>No certifications added</p>}
      {certifications.map((cert, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Certification Name"
            value={cert.name}
            onChange={e => updateCertification(i, "name", e.target.value)}
          />
          <input
            type="text"
            placeholder="Issuer"
            value={cert.issuer}
            onChange={e => updateCertification(i, "issuer", e.target.value)}
          />
          <button onClick={() => removeCertification(i)}>Remove</button>
        </div>
      ))}
      <button onClick={addCertification}>Add Certification</button>
    </div>
  );
}
