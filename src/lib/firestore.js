import {
  collection,
  query,
  where,
  getCountFromServer,
  doc,
  getDoc,
  getDocs,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebase/config";

// ===== جلب جميع التلامذة الغائبين =====
export const getAbsentStudents = async () => {
  try {
    const classeSnapshot = await getDocs(collection(db, "classe"));
    const classes = {};
    classeSnapshot.docs.forEach(doc => {
      classes[doc.id] = doc.data().libelle;
    });

    const eleveSnapshot = await getDocs(collection(db, "eleve"));

    const absents = eleveSnapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(el => el.statut === "absent")
      .map(el => ({
        id: el.id,
        nom: el.nom,
        statut: el.statut,
        num: el.num,
        debut: el.debut,
        fin: el.fin,
        classLibelle: classes[el.id_classe] || "غير محدد"
      }));

    return absents;

  } catch (error) {
    console.error("Erreur getAbsentStudents:", error);
    return [];
  }
};

// ===== جلب عدد الأقسام =====
export const getClasseNumber = async () => {
  const coll = collection(db, "classe");
  const snapshot = await getCountFromServer(coll);
  return snapshot.data().count;
};

// ===== جلب بيانات طالب =====
export const getStudentById = async (id) => {
  if (!id) return null;

  const docRef = doc(db, "eleve", id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) return null;

  const student = { id: docSnap.id, ...docSnap.data() };

  if (student.id_classe) {
    const classeRef = doc(db, "classe", student.id_classe);
    const classeSnap = await getDoc(classeRef);

    student.classe_libelle = classeSnap.exists()
      ? classeSnap.data().libelle
      : "غير معروف";
  }

  return student;
};

// ===== عدد الغائبين =====
export const getNumberOfAbsent = async () => {
  const coll = collection(db, "eleve");
  const q = query(coll, where("statut", "==", "absent"));
  const snapshot = await getCountFromServer(q);
  return snapshot.data().count;
};

// ===== تلامذة حسب قسم =====
export const getStudentsByClassId = async (class_id) => {
  if (!class_id) return [];

  const q = query(collection(db, "eleve"), where("id_classe", "==", class_id));
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

// ===== عدد التلامذة في قسم =====
export const getNumberOfstudentByClass = async (class_id) => {
  if (!class_id) return 0;

  const q = query(collection(db, "eleve"), where("id_classe", "==", class_id));
  const snapshot = await getCountFromServer(q);

  return snapshot.data().count;
};

// ===== اسم القسم =====
export const getClassNameById = async (id) => {
  if (!id) return "غير محدد";

  try {
    const docSnap = await getDoc(doc(db, "classe", id));

    return docSnap.exists()
      ? docSnap.data().libelle || "غير محدد"
      : "غير محدد";

  } catch (error) {
    console.error(error);
    return "غير محدد";
  }
};

// ===== المستخدمين =====
export const getUsers = async () => {
  try {
    const snapshot = await getDocs(collection(db, "users"));
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (err) {
    console.error(err);
    return [];
  }
};

export const approveUser = async (userId) => {
  await updateDoc(doc(db, "users", userId), { approved: true });
};

export const deleteUser = async (userId) => {
  await deleteDoc(doc(db, "users", userId));
};

export const studentNumber = async () => {
  const snapshot = await getCountFromServer(collection(db, "eleve"));
  return snapshot.data().count;
};

// ===== جلب العقوبات =====
export const getSanctions = async () => {
  try {
    // fetch classes
    const classeSnapshot = await getDocs(collection(db, "classe"));
    const classes = {};
    classeSnapshot.docs.forEach(doc => {
      classes[doc.id] = doc.data().libelle;
    });

    const eleveSnapshot = await getDocs(collection(db, "eleve"));

    return eleveSnapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(el => el.sanction)
      .map(el => ({
        id: el.id,
        nom: el.nom,
        classLibelle: classes[el.id_classe] || "غير محدد",
        motif: el.sanction?.motif || "-",
        debut: el.sanction?.debut || null,
        fin: el.sanction?.fin || null,
        rapport: el.sanction?.rapport || "-"
      }));

  } catch (error) {
    console.error(error);
    return [];
  }
};

// ===== إضافة عقوبة =====
export const addSanction = async (studentId, data) => {
  if (!studentId) return;

  try {
    await updateDoc(doc(db, "eleve", studentId), {
      sanction: {
        motif: data.motif || "",
        debut: data.debut ? new Date(data.debut) : null,
        fin: data.fin ? new Date(data.fin) : null,
        rapport: data.rapport || "",
      }
    });

  } catch (error) {
    console.error("Erreur addSanction:", error);
  }
};
export const getClasses = async () => {
  const snapshot = await getDocs(collection(db, "classe"));
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

// lib/getAllStudents.js



export const getAllStudents = async () => {
  try {
    // Fetch élèves
    const eleveSnapshot = await getDocs(collection(db, "eleve"));
    const elevesData = eleveSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    // Fetch classes
    const classeSnapshot = await getDocs(collection(db, "classe"));
    const classesMap = {};
    classeSnapshot.docs.forEach((doc) => {
      classesMap[doc.id] = doc.data().libelle;
    });

    // Merge
    const elevesWithClass = elevesData.map((el) => ({
      ...el,
      classLibelle: classesMap[el.id_classe] || "غير محدد",
    }));

    return elevesWithClass; // ✅ VERY IMPORTANT
  } catch (error) {
    console.log("can not fetch data", error);
    return [];
  }
};