import { db } from "@/lib/firebase-admin";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const data = await req.json();

    if (!Array.isArray(data)) {
      return NextResponse.json(
        { error: "JSON must be an array of objects" },
        { status: 400 }
      );
    }

    const batch = db.batch();
    const collectionRef = db.collection("eleve");

    data.forEach((obj) => {
      const docRef = collectionRef.doc(String(obj.id_eleve)); 
      batch.set(docRef, obj);
    });

    await batch.commit();

    return NextResponse.json({
      success: true,
      documentsInserted: data.length,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}
