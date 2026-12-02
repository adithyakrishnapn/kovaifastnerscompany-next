import { NextResponse } from "next/server";
import { adminDb, FieldValue } from "@/lib/firebaseAdminApp";

export async function POST() {
  try {
    if (adminDb) {
      await adminDb.collection("analytics").doc("counters").set({
        views: FieldValue.increment(1),
      }, { merge: true });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Visitor tracking error:", error);
    return NextResponse.json(
      { error: "Failed to track visit" },
      { status: 500 }
    );
  }
}
