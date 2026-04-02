"use client";
import React, { useState } from "react";
import "./billet.css";

export default function Billet({ eleve, onClose, onConfirm }) {
  const [isChecked, setIsChecked] = useState(false);

  // Current date and time
  const now = new Date();
  const dateString = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const timeString = `${hours}:${minutes}`;

  const handleChange = (event) => {
    setIsChecked(event.target.checked);
  };

  return (
    <div className="billet-overlay">
      <div className="billet-popup">
        <h2>بطاقة دخول</h2>
        <p className="billet-text">
          يسمح للتلميذ <strong>{eleve.nom}</strong>  
          المرسم بالسنة <strong>{eleve.classLibelle}</strong> 
          بالإلتحاق بالدرس.
        </p>
        <p className="billet-text">
          يوم <strong>{dateString}</strong> على الساعة <strong>{timeString}</strong>
        </p>

        {/* Checkbox */}
        <label className="billet-checkbox">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={handleChange}
            value="غياب مبرر"
          />
          غياب مبرر
        </label>

        {/* Buttons */}
        <div className="billet-buttons">
          <button className="confirm-btn" onClick={() => onConfirm && onConfirm(eleve, isChecked)}>
            تأكيد
          </button>
          <button className="cancel-btn" onClick={onClose}>
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}