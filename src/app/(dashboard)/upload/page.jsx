"use client"
import React, { useState } from "react";
import "./fileUpload.css";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    // Example validation (max 2MB)
    if (selectedFile.size > 2 * 1024 * 1024) {
      setError("File size must be less than 2MB");
      setFile(null);
      return;
    }

    setError("");
    setFile(selectedFile);

    // Preview for images
    if (selectedFile.type.startsWith("image/")) {
      setPreview(URL.createObjectURL(selectedFile));
    } else {
      setPreview(null);
    }
  };

  const handleUpload = () => {
    if (!file) {
      setError("Please select a file first");
      return;
    }

    // Simulate upload
    console.log("Uploading:", file);
    alert("File uploaded successfully!");

    // Reset
    setFile(null);
    setPreview(null);
  };

  return (
    <div className="upload-container">
      <h2>Upload File</h2>

      <input type="file" onChange={handleChange} />

      {error && <p className="error">{error}</p>}

      {file && (
        <div className="file-info">
          <p><strong>Name:</strong> {file.name}</p>
          <p><strong>Size:</strong> {(file.size / 1024).toFixed(2)} KB</p>
        </div>
      )}

      {preview && (
        <div className="preview">
          <img src={preview} alt="Preview" />
        </div>
      )}

      <button onClick={handleUpload}>Upload</button>
    </div>
  );
};

export default FileUpload;