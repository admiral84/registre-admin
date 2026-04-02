"use server";

import { db } from "@/lib/firebase-admin";

// ✅ نفس helper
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

// ✅ OPTIMIZED getAbsentStudents
export async function getAbsentStudents() {
  try {
    // 🔥 fetch in parallel (أهم تحسين)
    const [eleveSnapshot, classeSnapshot] = await Promise.all([
      db.collection("eleve").get(),
      db.collection("classe").get(),
    ]);

    // ✅ map classes (O(1))
    const classesMap = {};
    classeSnapshot.forEach((doc) => {
      classesMap[doc.id] = doc.data().libelle;
    });

    // ✅ filter + map (optimized)
    const absents = eleveSnapshot.docs
      .map((doc) => {
        const data = doc.data();

        return {
          id: doc.id,
          ...convertTimestamps(data),
        };
      })
      .filter((el) => el.statut === "absent")
      .map((el) => ({
        id: el.id,
        nom: el.nom,
        statut: el.statut,
        num: el.num,
        debut: el.debut,
        fin: el.fin,
        classLibelle: classesMap[el.id_classe] || "غير محدد",
      }));

    return absents;
  } catch (error) {
    console.error("Error getAbsentStudents:", error);
    return [];
  }
}