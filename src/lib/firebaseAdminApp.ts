import { initializeApp, getApps, getApp, cert } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

const initializeAdmin = () => {
  if (getApps().length > 0) {
    return getApp();
  }

  const cleanEnvVar = (val: string | undefined): string | undefined => {
    if (!val) return undefined;
    return val.replace(/['"]/g, "").trim();
  };

  const serviceAccount = {
    projectId: cleanEnvVar(process.env.FIREBASE_PROJECT_ID),
    privateKey: cleanEnvVar(process.env.FIREBASE_PRIVATE_KEY)?.replace(/\\n/g, "\n"),
    clientEmail: cleanEnvVar(process.env.FIREBASE_CLIENT_EMAIL),
  };

  return initializeApp({
    credential: cert(serviceAccount),
    databaseURL: cleanEnvVar(process.env.FIREBASE_DATABASE_URL),
  });
};

let adminApp: any = null;
let adminInitError: string | null = null;

if (
  typeof process !== "undefined" &&
  process.env.FIREBASE_PRIVATE_KEY &&
  process.env.FIREBASE_CLIENT_EMAIL
) {
  try {
    adminApp = initializeAdmin();
  } catch (error: any) {
    adminInitError = error?.message || String(error);
    console.warn("⚠️ Failed to initialize Firebase Admin SDK (possibly due to placeholder credentials):", error);
  }
} else {
  adminInitError = `Missing environment variables. FIREBASE_PRIVATE_KEY=${!!process.env.FIREBASE_PRIVATE_KEY}, FIREBASE_CLIENT_EMAIL=${!!process.env.FIREBASE_CLIENT_EMAIL}`;
}

export const adminDb = adminApp ? getFirestore(adminApp) : null;
export { FieldValue };
export { adminApp, adminInitError };
