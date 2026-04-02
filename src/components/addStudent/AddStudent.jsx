"use client";

import React, { useState } from "react";
import { addStudent } from "@/app/actions/eleve"; // server action
import { classData } from "@/app/(dashboard)/classe/classData"; // class list
import "./addStudent.css";

const AddStudent = ({ isOpen, onClose, onAdded }) => {
  const [formData, setFormData] = useState({
    nom: "",
    pere: "",
    parentphone: "",
    num: 0,
    id_classe: "",
    statut: "present",
  });
  const [saving, setSaving] = useState(false);

  // Handle input changes, convert num to number
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "num" ? parseInt(value, 10) || 0 : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.id_classe || !formData.nom || !formData.num) {
      alert("يرجى ملء جميع الحقول المطلوبة");
      return;
    }

    try {
      setSaving(true);

      // Prepare payload with correct types
      const payload = {
        nom: formData.nom,
        pere: formData.pere || null,
        parentphone: formData.parentphone || null,
        num: parseInt(formData.num, 10),
        id_classe: formData.id_classe,
        statut: formData.statut,
      };

      console.log("Payload sent to server action:", payload);

      // Call server action - it returns { success, id, student }
      const result = await addStudent(payload);
      console.log("Server action result:", result);

      // Check if the operation was successful
      if (result.success) {
        console.log("Student added successfully:", result.student);

        // Notify parent component with the new student data
        if (onAdded) {
          onAdded(result.student);
        }

        // Close popup
        onClose();

        // Reset form
        setFormData({
          nom: "",
          pere: "",
          parentphone: "",
          num: 0,
          id_classe: "",
          statut: "present",
        });
      } else {
        // Handle error from server action
        alert(result.error || "حدث خطأ أثناء إضافة التلميذ");
      }
    } catch (error) {
      console.error("Erreur ajout :", error);
      alert(error.message || "حدث خطأ أثناء إضافة التلميذ");
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <div className="popup-header">
          <h2>إضافة تلميذ</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <form className="popup-form" onSubmit={handleSubmit}>
          {/* Name */}
          <div className="form-group">
            <label>الإسم و اللقب</label>
            <input
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              required
            />
          </div>

          {/* Class */}
          <div className="form-group">
            <label>القسم</label>
            <select
              name="id_classe"
              value={formData.id_classe}
              onChange={handleChange}
              required
            >
              <option value="">اختر القسم</option>
              {classData.map((classe) => (
                <option key={classe.id_class} value={classe.id_class}>
                  {classe.libelle}
                </option>
              ))}
            </select>
          </div>

          {/* Father's Name */}
          <div className="form-group">
            <label>إسم الأب</label>
            <input
              type="text"
              name="pere"
              value={formData.pere}
              onChange={handleChange}
            />
          </div>

          {/* Parent Phone */}
          <div className="form-group">
            <label>هاتف الولي</label>
            <input
              type="text"
              name="parentphone"
              value={formData.parentphone}
              onChange={handleChange}
            />
          </div>

          {/* Student Number */}
          <div className="form-group">
            <label>الرقم</label>
            <input
              type="number"
              name="num"
              value={formData.num}
              onChange={handleChange}
              required
            />
          </div>

          {/* Status */}
          <div className="form-group">
            <label>الحالة</label>
            <select
              name="statut"
              value={formData.statut}
              onChange={handleChange}
            >
              <option value="present">✅ حاضر</option>
              <option value="absent">❌ غائب</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="form-actions">
            <button type="submit" className="save-btn" disabled={saving}>
              {saving ? "جار الحفظ..." : "💾 إضافة"}
            </button>
            <button type="button" className="cancel-btn" onClick={onClose}>
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;