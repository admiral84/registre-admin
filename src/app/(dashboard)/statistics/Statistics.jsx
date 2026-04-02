"use client";

import React, { useState, useRef } from "react";
import "./statistics.css";
import { getStatisticsByClass } from "@/app/actions/statistics";
import { classData } from "../classe/classData";

const Statistics = ({ initialStats }) => {
  const [stats] = useState(initialStats);
  const [classId, setClassId] = useState("");
  const [classStats, setClassStats] = useState(null);
  const [loading, setLoading] = useState(false);

  const timeoutRef = useRef(null);

  // 🔥 DEBOUNCED FETCH
  const handleClassChange = (id) => {
    setClassId(id);

    if (!id) {
      setClassStats(null);
      return;
    }

    setLoading(true);

    // clear previous call
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(async () => {
      const data = await getStatisticsByClass(id);
      setClassStats(data);
      setLoading(false);
    }, 400); // 🔥 prevents spam queries
  };

  return (
    <div className="page rtl">
      <h1>إحصائيات حسب الجنس</h1>

      {/* 🔝 GLOBAL */}
      <div className="stats">
        <div className="stat-card">
          <p>عدد الإناث</p>
          <h2>{stats?.females || 0}</h2>
        </div>

        <div className="stat-card">
          <p>عدد الذكور</p>
          <h2>{stats?.males || 0}</h2>
        </div>
      </div>

      {/* 🔽 CLASS SELECT */}
      <div style={{ marginTop: "30px" }}>
        <h2>حسب القسم</h2>

        <select
          value={classId}
          onChange={(e) => handleClassChange(e.target.value)}
          disabled={loading}
        >
          <option value="">اختر القسم</option>
          {classData.map((cl) => (
            <option key={cl.id_class} value={cl.id_class}>
              {cl.libelle}
            </option>
          ))}
        </select>
      </div>

      {/* ⏳ LOADING */}
      {loading && <p>جاري التحميل...</p>}

      {/* ✅ CLASS RESULT */}
      {classStats && !loading && (
        <div className="stats">
          <div className="stat-card">
            <p>عدد الإناث</p>
            <h2>{classStats.females}</h2>
          </div>

          <div className="stat-card">
            <p>عدد الذكور</p>
            <h2>{classStats.males}</h2>
          </div>
        </div>
      )}

      {/* EMPTY */}
      {!classStats && !loading && (
        <p style={{ marginTop: "15px" }}>
          اختر قسماً لعرض الإحصائيات
        </p>
      )}
    </div>
  );
};

export default Statistics;