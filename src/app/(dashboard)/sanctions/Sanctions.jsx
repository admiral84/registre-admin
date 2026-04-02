"use client";

import React, { useState } from "react";
import "./sanctions.css";
import { useSession } from "next-auth/react";
import { addSanction } from "@/app/actions/sanctions";
import { getStudentsByClassId } from "@/app/actions/eleve";
import { classData } from "../classe/classData";
import { useRouter } from "next/navigation";

const Sanctions = ({ initialSanctions }) => {
  const router = useRouter();

  const [sanctions, setSanctions] = useState(initialSanctions || []);
  const [students, setStudents] = useState([]);

  const { data: session } = useSession();
  const role = session?.user?.role;

  const [form, setForm] = useState({
    studentId: "",
    classId: "",
    motif: "",
    debut: "",
    fin: "",
    rapport: "",
  });

  // ✅ load students only when needed
  const handleClassChange = async (classId) => {
    setForm({ ...form, studentId: "", classId });

    if (!classId) return setStudents([]);

    const data = await getStudentsByClassId(classId);
    setStudents(data);
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await addSanction(form.studentId, form);

    if (res.success) {
      router.refresh(); // 🔥 أهم سطر
    }
  };

  return (
    <div className="sanctions-container">
      <h1>⚠️ العقوبات</h1>

      {/* FORM */}
      <form className="sanction-form" onSubmit={handleSubmit}>
        <select
          value={form.classId}
          onChange={(e) => handleClassChange(e.target.value)}
        >
          <option value="">اختر القسم</option>
          {classData.map((cl) => (
            <option key={cl.id_class} value={cl.id_class}>
              {cl.libelle}
            </option>
          ))}
        </select>

        <select
          value={form.studentId}
          onChange={(e) =>
            setForm({ ...form, studentId: e.target.value })
          }
        >
          <option value="">اختر التلميذ</option>
          {students.map((st) => (
            <option key={st.id} value={st.id}>
              {st.nom}
            </option>
          ))}
        </select>

        <input
          placeholder="السبب"
          value={form.motif}
          onChange={(e) =>
            setForm({ ...form, motif: e.target.value })
          }
        />

        <input
          type="date"
          value={form.debut}
          onChange={(e) =>
            setForm({ ...form, debut: e.target.value })
          }
        />

        <input
          type="date"
          value={form.fin}
          onChange={(e) =>
            setForm({ ...form, fin: e.target.value })
          }
        />

        <input
          placeholder="التقرير"
          value={form.rapport}
          onChange={(e) =>
            setForm({ ...form, rapport: e.target.value })
          }
        />

        <button type="submit">إضافة</button>
      </form>

      {/* TABLE */}
      {sanctions.length === 0 ? (
        <p>لا توجد عقوبات</p>
      ) : (
        <table className="sanctions-table">
          <thead>
            <tr>
              <th>#</th>
              <th>الاسم</th>
              <th>القسم</th>
              <th>السبب</th>
              <th>تاريخ البداية</th>
              <th>تاريخ النهاية</th>
              <th>التقرير</th>
            </tr>
          </thead>

          <tbody>
            {sanctions.map((el, index) => (
              <tr key={el.id}>
                <td>{index + 1}</td>
                <td>{el.nom}</td>
                <td>{el.classLibelle}</td>
                <td>{el.motif}</td>
                <td>{formatDate(el.debut)}</td>
                <td>{formatDate(el.fin)}</td>
                <td>{el.rapport}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Sanctions;