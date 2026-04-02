import { NextResponse } from "next/server";
import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import { auth as adminAuth } from "@/lib/firebase-admin";


export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    // ✅ Check user exists (Admin)
    try {
      await adminAuth.getUserByEmail(email);
    } catch {
      return NextResponse.json(
        { error: "No account found with this email" },
        { status: 404 }
      );
    }

    // ✅ Send email automatically
    const auth = getAuth();
    await sendPasswordResetEmail(auth, email);
    const resetLink = await adminAuth.generatePasswordResetLink(email);

    return NextResponse.json({
      success: "Password reset email sent",
    });

  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}