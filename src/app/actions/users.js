"use server";

import { db, auth } from "@/lib/firebase-admin";

// ✅ Get all users
// Update your getUsers function to include profileCompleted
export async function getUsers() {
  try {
    const snapshot = await db.collection("users").get();

    return snapshot.docs.map((doc) => {
      const data = doc.data();

      return {
        id: doc.id,
        nom: data.nom || "",
        prenom: data.prenom || "",
        email: data.email || "",
        identifiant: data.identifiant || "",
        role: data.role || "user",
        approved: data.approved || false,
        profileCompleted: data.profileCompleted || false, // ← ADD THIS LINE
        createdAt: data.createdAt?.toMillis
          ? data.createdAt.toMillis()
          : data.createdAt,
        updatedAt: data.updatedAt?.toMillis
          ? data.updatedAt.toMillis()
          : data.updatedAt,
      };
    });
  } catch (err) {
    console.error(err);
    return [];
  }
}

// ✅ Approve
export async function approveUser(userId) {
  if (!userId) return { success: false };

  await db.collection("users").doc(userId).update({ approved: true });

  return { success: true };
}

// ✅ Update role
export async function updateUserRole(userId, role) {
  if (!userId) return { success: false };

  await db.collection("users").doc(userId).update({ role });

  return { success: true };
}

// ✅ Delete
export async function deleteUser(userId) {
  if (!userId) return { success: false };

  try {
    await auth.deleteUser(userId);
    await db.collection("users").doc(userId).delete();

    return { success: true };
  } catch (err) {
    console.error("deleteUser error:", err);
    return { success: false, error: err.message };
  }
}