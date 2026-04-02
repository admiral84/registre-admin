"use client";

import React, { useState } from "react";
import "./emploi.css";
import { classData } from "../classe/classData";

function Page() {
  const [selectedClasse, setSelectedClasse] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const fromList = Array.from({ length: 10 }, (_, i) => i + 8);
  const toList = Array.from({ length: 8 }, (_, i) => i + 9);

  return (
    <div className="container">
      <h2 className="title">Filtrer</h2>

      {/* Classe */}
      <div className="form-group">
        <label>Classe :</label>
        <select
          value={selectedClasse}
          onChange={(e) => setSelectedClasse(e.target.value)}
        >
          <option value="">-- Choisir une classe --</option>

          {classData.map((item) => (
            <option key={item.id_class} value={item.id_class}>
              {item.libelle}
            </option>
          ))}
        </select>
      </div>

      {/* De */}
      <div className="form-group">
        <label>De :</label>
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          <option value="">-- De --</option>
          {fromList.map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
      </div>

      {/* Jusqu'à */}
      <div className="form-group">
        <label>Jusqu'à :</label>
        <select value={to} onChange={(e) => setTo(e.target.value)}>
          <option value="">-- Jusqu'à --</option>
          {toList.map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default Page;