import { useState } from "react";

export default function PersonalInfo({ data, onChange }) {
  const [previewPhoto, setPreviewPhoto] = useState(data.photo || "");

  const handleChange = (field, value) => onChange(field, value);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleChange("photo", reader.result); // store base64 photo
        setPreviewPhoto(reader.result);       // show preview
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    handleChange("photo", "");
    setPreviewPhoto("");
  };

  return (
    <div>
      <h3>Personal Info</h3>

      {/* Photo upload */}
      <div style={{ marginBottom: "10px" }}>
        {previewPhoto && (
          <div>
            <img
              src={previewPhoto}
              alt="Profile"
              style={{ width: "120px", height: "120px", borderRadius: "50%", display: "block", marginBottom: "5px" }}
            />
            <button onClick={removePhoto} style={{ marginBottom: "5px" }}>Remove Photo</button>
          </div>
        )}

        {/* Hidden file input */}
        <input
          type="file"
          accept="image/*"
          onChange={handlePhotoUpload}
          style={{ display: "none" }}
          id="photoUpload"
        />
        {/* Custom label as "Add Photo+" */}
        <label
          htmlFor="photoUpload"
          style={{
            display: "inline-block",
            padding: "6px 12px",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer",
            borderRadius: "4px"
          }}
        >
          Add Photo+
        </label>
      </div>

      {/* Personal info fields */}
      <input
        type="text"
        placeholder="Full Name"
        value={data.fullName}
        onChange={(e) => handleChange("fullName", e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={data.email}
        onChange={(e) => handleChange("email", e.target.value)}
      />
      <input
        type="text"
        placeholder="Phone"
        value={data.phone}
        onChange={(e) => handleChange("phone", e.target.value)}
      />
      <input
        type="text"
        placeholder="Location"
        value={data.location}
        onChange={(e) => handleChange("location", e.target.value)}
      />
      <input
        type="text"
        placeholder="LinkedIn"
        value={data.linkedin}
        onChange={(e) => handleChange("linkedin", e.target.value)}
      />
    </div>
  );
}
