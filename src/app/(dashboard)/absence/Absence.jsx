"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import Billet from "@/components/billet/Billet";
import "./absence.css";

export default function AbsenceClient({ initialEleves }) {
  const [eleves, setEleves] = useState(initialEleves || []);
  const [selectedEleve, setSelectedEleve] = useState(null);
  const [billetOpen, setBilletOpen] = useState(false);

  const openBillet = (eleve) => {
    setSelectedEleve(eleve);
    setBilletOpen(true);
  };

  const closeBillet = () => {
    setSelectedEleve(null);
    setBilletOpen(false);
  };

  return (
    <div className="absence-page">
      <h1>التلاميذ الغائبون</h1>

      {billetOpen && selectedEleve && (
        <Billet eleve={selectedEleve} onClose={closeBillet} />
      )}

      {eleves.length === 0 ? (
        <p className="empty">لا يوجد غائبون اليوم</p>
      ) : (
        <table className="absence-table">
          <thead>
            <tr>
              <th>الاسم</th>
              <th>القسم</th>
              <th>الحالة</th>
              <th>بطاقة دخول</th>
            </tr>
          </thead>
          <tbody>
            {eleves.map((el) => (
              <tr key={el.id} className="absent-row">
                <td>{el.nom}</td>
                <td>{el.classLibelle}</td>
                <td>❌ غائب</td>
                <td
                  className="billet"
                  style={{ cursor: "pointer" }}
                  onClick={() => openBillet(el)}
                >
                  <BookOpen />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}