"use server";

import { db } from "@/lib/firebase-admin";
import { revalidatePath } from "next/cache";

// Helper function to convert Firestore timestamps to plain objects
function convertTimestamps(obj) {
  if (!obj) return obj;

  if (Array.isArray(obj)) {
    return obj.map((item) => convertTimestamps(item));
  }

  if (typeof obj === "object" && obj !== null) {
    if (
      "seconds" in obj &&
      "nanoseconds" in obj &&
      Object.keys(obj).length === 2
    ) {
      return new Date(obj.seconds * 1000).toISOString();
    }

    const converted = {};
    for (const [key, value] of Object.entries(obj)) {
      converted[key] = convertTimestamps(value);
    }
    return converted;
  }

  return obj;
}

// ✅ Get all students
export async function getAllStudents() {
  try {
    const [eleveSnapshot, classeSnapshot] = await Promise.all([
      db.collection("eleve").get(),
      db.collection("classe").get(),
    ]);

    const classesMap = {};
    classeSnapshot.forEach((doc) => {
      classesMap[doc.id] = doc.data().libelle;
    });

    const students = eleveSnapshot.docs.map((doc) => {
      const data = doc.data();

      return {
        id: doc.id,
        ...convertTimestamps(data),
        classLibelle: classesMap[data.id_classe] || "غير محدد",
      };
    });

    return students;
  } catch (error) {
    console.error("Error fetching students:", error);
    return [];
  }
}

// ✅ Get single student
export async function getStudentById(studentId) {
  if (!studentId) return null;

  try {
    const studentSnap = await db
      .collection("eleve")
      .doc(studentId)
      .get();

    if (!studentSnap.exists) return null;

    const studentData = {
      id: studentSnap.id,
      ...studentSnap.data(),
    };

    return convertTimestamps(studentData);
  } catch (error) {
    console.error("Error fetching student:", error);
    return null;
  }
}

// ✅ Add student
export async function addStudent(studentData) {
  try {
    const studentsRef = db.collection("eleve");

    const snapshot = await studentsRef
      .where("id_classe", "==", studentData.id_classe)
      .get();

    const maxNum = snapshot.docs.reduce((max, doc) => {
      const num = doc.data().num || 0;
      return num > max ? num : max;
    }, 0);

    const newStudent = {
      nom: studentData.nom,
      pere: studentData.pere || null,
      parentphone: studentData.parentphone || null,
      num: studentData.num || maxNum + 1,
      id_classe: studentData.id_classe,
      statut: studentData.statut || "present",
      debut: studentData.debut ? new Date(studentData.debut) : null,
      fin: studentData.fin ? new Date(studentData.fin) : null,
    };

    const docRef = await studentsRef.add(newStudent);

    revalidatePath("/eleve");

    return {
      success: true,
      id: docRef.id,
      student: convertTimestamps({ id: docRef.id, ...newStudent }),
    };
  } catch (error) {
    console.error("Error adding student:", error);
    return { success: false, error: error.message };
  }
}

// ✅ Delete student + reorder
export async function deleteStudent(studentId, classId, studentNum) {
  if (!studentId) {
    return { success: false, error: "Student ID is required" };
  }

  try {
    await db.collection("eleve").doc(studentId).delete();

    if (classId && studentNum !== undefined) {
      const snapshot = await db
        .collection("eleve")
        .where("id_classe", "==", classId)
        .get();

      const updates = snapshot.docs
        .filter((doc) => doc.data().num > studentNum)
        .map((doc) =>
          doc.ref.update({ num: doc.data().num - 1 })
        );

      await Promise.all(updates);
    }

    revalidatePath("/eleve");
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Error deleting student:", error);
    return { success: false, error: error.message };
  }
}

// ✅ Update student
export async function updateStudentSimple(studentId, studentData) {
  if (!studentId) {
    return { success: false, error: "Student ID is required" };
  }

  try {
    const updateData = {};

    for (const [key, value] of Object.entries(studentData)) {
      if (value !== undefined) {
        if ((key === "debut" || key === "fin") && value) {
          updateData[key] = new Date(value);
        } else if (key === "num" && value) {
          updateData[key] = parseInt(value);
        } else {
          updateData[key] = value;
        }
      }
    }

    await db.collection("eleve").doc(studentId).update(updateData);

    revalidatePath("/eleve");
    revalidatePath(`/eleve/${studentId}`);
    revalidatePath("/");

    return { success: true };
  } catch (error) {
    console.error("Error updating student:", error);
    return { success: false, error: error.message };
  }
}

// ✅ Get students by class
export async function getStudentsByClassId(classId) {
  if (!classId) return [];

  try {
    const snapshot = await db
      .collection("eleve")
      .where("id_classe", "==", classId)
      .get();

    const students = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...convertTimestamps(doc.data()),
    }));

    return students.sort((a, b) => (a.num || 0) - (b.num || 0));
  } catch (error) {
    console.error("Error fetching students by class:", error);
    return [];
  }
}

// ✅ Count students
export async function getStudentCount() {
  try {
    const snapshot = await db.collection("eleve").get();
    return snapshot.size;
  } catch (error) {
    console.error("Error counting students:", error);
    return 0;
  }
}