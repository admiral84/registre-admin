"use server";

import { db } from "@/lib/firebase-admin";
import { cache } from "react";

// 🔥 GLOBAL STATS (CACHED)
export const getGlobalStatistics = cache(async () => {
  try {
    const snapshot = await db.collection("eleve").get();

    let males = 0;
    let females = 0;

    snapshot.forEach((doc) => {
      const data = doc.data();
      if (data.sexe === "m") males++;
      if (data.sexe === "f") females++;
    });

    return { males, females };
  } catch (error) {
    console.error("getGlobalStatistics error:", error);
    return { males: 0, females: 0 };
  }
});

// 🔥 CLASS STATS (LIGHT QUERY)
export async function getStatisticsByClass(id_classe) {
  if (!id_classe) return { males: 0, females: 0 };

  try {
    const snapshot = await db
      .collection("eleve")
      .where("id_classe", "==", id_classe)
      .get();

    let males = 0;
    let females = 0;

    snapshot.forEach((doc) => {
      const data = doc.data();
      if (data.sexe === "m") males++;
      if (data.sexe === "f") females++;
    });

    return { males, females };
  } catch (error) {
    console.error("getStatisticsByClass error:", error);
    return { males: 0, females: 0 };
  }
}