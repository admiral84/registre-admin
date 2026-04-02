"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Popup from "@/components/popup/Popup";
import AddStudent from "@/components/addStudent/AddStudent";

import { deleteStudent, updateStudentSimple,getAllStudents } from "@/app/actions/eleve";
import "./eleve.css";

export default function ElevePage({ initialStudents }) {
  const [eleves, setEleves] = useState(initialStudents || []);
  //const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [ajoutEleve, setAjoutEleve] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const router = useRouter();

 
  const fetchData = async () => {
    try {
      setLoading(true);
      
      setEleves(data);
    } catch (error) {
      console.error("Erreur chargement :", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredEleves = eleves.filter((el) =>
    el.nom?.toLowerCase().includes(search.toLowerCase())
  );

  // Delete student using Server Action
  const handleDeleteStudent = async (id, classId, studentNum) => {
    if (!window.confirm("هل تريد حذف هذا التلميذ؟")) return;

    setActionLoading(true);
    
    try {
      const result = await deleteStudent(id, classId, studentNum);
      
      if (result.success) {
        // Refresh the list after deletion
       router.refresh();
        // Optional: Show success message
        console.log("Student deleted successfully");
      } else {
        console.error("Delete failed:", result.error);
        alert("Failed to delete student: " + result.error);
      }
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("An error occurred while deleting the student");
    } finally {
      setActionLoading(false);
    }
  };

  // Update student using Server Action
  const handleUpdateStudent = async (studentId, formData) => {
    setActionLoading(true);
    
    try {
      const result = await updateStudentSimple(studentId, formData);
      
      if (result.success) {
        // Refresh the list after update
        await fetchData();
        closePopup();
        // Optional: Show success message
        console.log("Student updated successfully");
      } else {
        console.error("Update failed:", result.error);
        alert("Failed to update student: " + result.error);
      }
    } catch (error) {
      console.error("Error updating student:", error);
      alert("An error occurred while updating the student");
    } finally {
      setActionLoading(false);
    }
  };

  const openAddStudent = () => setAjoutEleve(true);
  const closeAddStudent = () => setAjoutEleve(false);

  const updateStudent = (id) => {
    setSelectedId(id);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setSelectedId(null);
  };

  const goToEleveDetail = (id) => router.push(`/eleve/${id}`);

  const handleStudentAdded = async (newStudent) => {
    if (!newStudent || newStudent.id_classe === undefined || newStudent.num === undefined) {
      console.error("newStudent missing id_classe or num:", newStudent);
      return;
    }

    await fetchData();
    closeAddStudent();
  };

 // if (loading) return <p className="loading">Chargement...</p>;

  return (
    <div className="eleve-page">
      {/* Popup تعديل */}
      <Popup
        isOpen={isPopupOpen}
        onClose={closePopup}
        id={selectedId}
        onUpdated={() => fetchData()}
        onUpdate={handleUpdateStudent} // Pass the server action handler
      />

      {/* Popup إضافة */}
      <AddStudent
        isOpen={ajoutEleve}
        onClose={closeAddStudent}
        onAdded={handleStudentAdded}
      />

      <div className="header">
        <h1>قائمة التلاميذ</h1>
        <button className="add-btn" onClick={openAddStudent} disabled={actionLoading}>
          {actionLoading ? "جاري المعالجة..." : "إضافة تلميذ"}
        </button>
      </div>

      <input
        type="text"
        className="search"
        placeholder="ابحث..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        disabled={actionLoading}
      />

      <table className="eleve-table">
        <thead>
          <tr>
            <th>الاسم</th>
            <th>القسم</th>
            <th>الحالة</th>
            <th>إجراءات</th>
          </tr>
        </thead>

        <tbody>
          {filteredEleves.length === 0 && (
            <tr>
              <td colSpan={4} className="empty">
                لا يوجد تلاميذ
              </td>
            </tr>
          )}

          {filteredEleves.map((el) => {
            const isPresent = el.statut === "present";

            return (
              <tr
                key={el.id}
                className={isPresent ? "present-row" : "absent-row"}
              >
                <td
                  style={{ cursor: "pointer", textDecoration: "underline" }}
                  onClick={() => goToEleveDetail(el.id)}
                >
                  {el.nom}
                </td>
                <td>{el.classLibelle}</td>
                <td>{isPresent ? "✅ حاضر" : "❌ غائب"}</td>
                <td className="actions">
                  <button 
                    className="edit" 
                    onClick={() => updateStudent(el.id)}
                    disabled={actionLoading}
                  >
                    ✏️
                  </button>
                  <button 
                    className="delete" 
                    onClick={() => handleDeleteStudent(el.id, el.id_classe, el.num)}
                    disabled={actionLoading}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      
      {actionLoading && (
        <div className="loading-overlay">
          <p>جاري المعالجة...</p>
        </div>
      )}
    </div>
  );
}