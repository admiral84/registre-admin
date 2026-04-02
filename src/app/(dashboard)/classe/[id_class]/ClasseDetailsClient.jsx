"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./singleClass.css";

export default function ClasseDetailsClient({
  initialStudents,
  classLibelle,
}) {
  const router = useRouter();

  const [students, setStudents] = useState(initialStudents || []);

  const goToStudent = (id) => {
    router.push(`/eleve/${id}`);
  };

  return (
    <div className="classe-page">
      <h1>القسم: {classLibelle}</h1>

      {students.length === 0 ? (
        <p>لا يوجد تلاميذ في هذا القسم</p>
      ) : (
        <table className="students-table">
          <thead>
            <tr>
              <th>الرقم</th>
              <th>الإسم</th>
              <th>اسم الأب</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            {students.map((eleve) => (
              <tr key={eleve.id}>
                <td>{eleve.num}</td>

                <td
                  className="clickable-name"
                  onClick={() => goToStudent(eleve.id)}
                  style={{ cursor: "pointer", color: "#0070f3" }}
                >
                  {eleve.nom}
                </td>

                <td>{eleve.pere || "-"}</td>

                <td>
                  {eleve.statut === "present"
                    ? "✅ حاضر"
                    : "❌ غائب"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}