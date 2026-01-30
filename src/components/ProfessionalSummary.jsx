export default function ProfessionalSummary({ value, onChange }) {
  return (
    <div>
      <h3>Professional Summary</h3>
      <textarea
        placeholder="Summary"
        value={value || ""}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}
