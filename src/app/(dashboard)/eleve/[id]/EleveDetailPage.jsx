"use client";

import { useState } from "react";
import "./singleStudent.css";
import { classData } from "../../classe/classData";

// ✅ O(1) lookup
const classLookup = classData.reduce((acc, curr) => {
  acc[curr.id_class] = curr.libelle;
  return acc;
}, {});

export default function EleveDetailClient({ initialStudent }) {
  const [eleve, setEleve] = useState(initialStudent);

  if (!eleve) {
    return <p className="not-found">لم يتم العثور على التلميذ</p>;
  }

  const classLibelle = eleve.id_classe
    ? classLookup[eleve.id_classe] || "غير معروف"
    : "غير معروف";

  const formatDate = (dateString) => {
    if (!dateString) return "غير محدد";
    try {
      return new Date(dateString).toLocaleDateString("ar-EG");
    } catch {
      return dateString;
    }
  };

  return (
    <div className="eleve-detail-page">
      <h1>معلومات التلميذ</h1>

      <div className="info">
        <p><strong>الإسم و اللقب :</strong> {eleve.nom || "غير محدد"}</p>
        <p><strong>الرقم :</strong> {eleve.num || "غير محدد"}</p>
        <p><strong>اسم الأب :</strong> {eleve.pere || "غير محدد"}</p>
        <p><strong>هاتف الولي :</strong> {eleve.parentphone || "غير محدد"}</p>

        <p><strong>القسم :</strong> {classLibelle}</p>

        <p>
          <strong>الحالة :</strong>{" "}
          {eleve.statut === "present" ? "✅ حاضر" : "❌ غائب"}
        </p>

        {eleve.debut && (
          <p><strong>تاريخ بداية الغياب :</strong> {formatDate(eleve.debut)}</p>
        )}
        {eleve.fin && (
          <p><strong>تاريخ نهاية الغياب :</strong> {formatDate(eleve.fin)}</p>
        )}
      </div>

      {/* Sanction */}
      {eleve.sanction && (
        <>
          <h2>العقوبات</h2>
          <div className="info">
            <p><strong>المخالفة :</strong> {eleve.sanction.motif || "غير محدد"}</p>

            {eleve.sanction.debut && (
              <p><strong>تاريخ بداية العقوبة :</strong> {formatDate(eleve.sanction.debut)}</p>
            )}
            {eleve.sanction.fin && (
              <p><strong>تاريخ نهاية العقوبة :</strong> {formatDate(eleve.sanction.fin)}</p>
            )}
            {eleve.sanction.rapport && (
              <p><strong>التقرير :</strong> {eleve.sanction.rapport}</p>
            )}
          </div>
        </>
      )}

      {/* Absences */}
      <h2>الغيابات</h2>
      {eleve.absence && eleve.absence.length > 0 ? (
        <table className="absence-table">
          <thead>
            <tr>
              <th>تاريخ البداية</th>
              <th>تاريخ النهاية</th>
              <th>مبررة</th>
            </tr>
          </thead>
          <tbody>
            {eleve.absence.map((abs, index) => (
              <tr key={index} className={abs.justified ? "justified" : "not-justified"}>
                <td>{formatDate(abs.date_deb)}</td>
                <td>{formatDate(abs.date_fin)}</td>
                <td>{abs.justified ? "✅ نعم" : "❌ لا"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>لا توجد غيابات مسجلة.</p>
      )}
    </div>
  );
}