import admin from "firebase-admin";

if (!admin.apps.length) {
  // Lire la variable d'environnement
  const base64EncodedServiceAccount = process.env.BASE64_ENCODED_SERVICE_ACCOUNT;

  // Décoder la Base64 en JSON
  const decodedServiceAccount = Buffer.from(base64EncodedServiceAccount, "base64").toString("utf-8");
  const credentials = JSON.parse(decodedServiceAccount);

  // Initialiser Firebase Admin
  admin.initializeApp({
    credential: admin.credential.cert(credentials),
  });
}

export const db = admin.firestore();
