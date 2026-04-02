"use client";

import React, { useEffect, useState } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../../firebase/config";
import { classData } from "@/app/(dashboard)/classe/classData";
import "./popup.css";

const Popup = ({ isOpen, onClose, id, onUpdated }) => {
  const [formData, setFormData] = useState({
    nom: "",
    pere: "",
    parentphone: "",
    num: "",
    id_classe: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen || !id) return;

    const fetchStudent = async () => {
      try {
        setLoading(true);

        const docRef = doc(db, "eleve", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setFormData(docSnap.data());
        } else {
          console.log("No document found");
        }
      } catch (error) {
        console.error("Erreur récupération :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id, isOpen]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const docRef = doc(db, "eleve", id);
      await updateDoc(docRef, formData);

      if (onUpdated) onUpdated();
      onClose();
    } catch (error) {
      console.error("Erreur update :", error);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <div className="popup-header">
          <h2>تعديل تلميذ</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {loading ? (
          <div className="loader">Loading...</div>
        ) : (
          <form className="popup-form" onSubmit={handleSubmit}>
            
            <div className="form-group">
              <label>الإسم و اللقب</label>
              <input
                type="text"
                name="nom"
                value={formData.nom || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>القسم</label>
              <select
                name="id_classe"
                value={formData.id_classe || ""}
                onChange={handleChange}
                required
              >
                <option value="">اختر القسم</option>
                {classData.map((classe) => (
                  <option
                    key={classe.id_class}
                    value={classe.id_class}
                  >
                    {classe.libelle}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>إسم الأب</label>
              <input
                type="text"
                name="pere"
                value={formData.pere || ""}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>هاتف الولي</label>
              <input
                type="text"
                name="parentphone"
                value={formData.parentphone || ""}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>الرقم</label>
              <input
                type="text"
                name="num"
                value={formData.num || ""}
                onChange={handleChange}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="save-btn" disabled={saving}>
                {saving ? "جار الحفظ..." : "💾 حفظ"}
              </button>

              <button type="button" className="cancel-btn" onClick={onClose}>
                إلغاء
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Popup;
