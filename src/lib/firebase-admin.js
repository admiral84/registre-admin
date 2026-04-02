import admin from "firebase-admin";

let adminApp;

if (!admin.apps.length) {
  try {
    adminApp = admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      }),
    });
  } catch (error) {
    console.error("Firebase Admin initialization error:", error);
    throw error;
  }
} else {
  adminApp = admin.app();
}

// ✅ Export services
const db = admin.firestore(adminApp);
const auth = admin.auth(adminApp);

export { db, auth };