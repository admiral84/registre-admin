"use client";
import { useState } from "react";
import "./uploadJson.css";

export default function UploadJson() {
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.endsWith(".json")) {
      setError(true);
      setMessage("Please upload a JSON file");
      return;
    }

    setFileName(file.name);
    setLoading(true);
    setMessage("");
    setError(false);

    try {
      const text = await file.text();
      const jsonData = JSON.parse(text);

      const res = await fetch("/api/upload-json", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(jsonData),
      });

      const result = await res.json();

      setMessage("File uploaded successfully ✅");
      setError(false);
    } catch (err) {
      setMessage("Invalid JSON or server error ❌");
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-container">
      <label className="upload-box">
        <input
          type="file"
          accept=".json"
          onChange={handleUpload}
          hidden
        />
        <span className="upload-text">
          {fileName ? fileName : "Click or drop a JSON file"}
        </span>
      </label>

      {loading && <p className="loading">Uploading...</p>}

      {message && (
        <p className={error ? "message error" : "message success"}>
          {message}
        </p>
      )}
    </div>
  );
}
