"use server";

import { db } from "@/lib/firebase-admin";

// ✅ helper
function convertTimestamps(obj) {
  if (!obj) return obj;

  if (Array.isArray(obj)) {
    return obj.map(convertTimestamps);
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
    for (const [k, v] of Object.entries(obj)) {
      converted[k] = convertTimestamps(v);
    }
    return converted;
  }

  return obj;
}

// ✅ optimized
export async function getSanctions() {
  try {
    const [eleveSnapshot, classeSnapshot] = await Promise.all([
      db.collection("eleve").get(),
      db.collection("classe").get(),
    ]);

    const classesMap = {};
    classeSnapshot.forEach((doc) => {
      classesMap[doc.id] = doc.data().libelle;
    });

    return eleveSnapshot.docs
      .map((doc) => ({
        id: doc.id,
        ...convertTimestamps(doc.data()),
      }))
      .filter((el) => el.sanction)
      .map((el) => ({
        id: el.id,
        nom: el.nom,
        classLibelle: classesMap[el.id_classe] || "غير محدد",
        motif: el.sanction?.motif || "-",
        debut: el.sanction?.debut || null,
        fin: el.sanction?.fin || null,
        rapport: el.sanction?.rapport || "-",
      }));
  } catch (error) {
    console.error("Error getSanctions:", error);
    return [];
  }
}

// ✅ add sanction (admin sdk)
export async function addSanction(studentId, data) {
  if (!studentId) return { success: false };

  try {
    await db.collection("eleve").doc(studentId).update({
      sanction: {
        motif: data.motif || "",
        debut: data.debut ? new Date(data.debut) : null,
        fin: data.fin ? new Date(data.fin) : null,
        rapport: data.rapport || "",
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Erreur addSanction:", error);
    return { success: false, error: error.message };
  }
}