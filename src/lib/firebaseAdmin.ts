import { initializeApp, getApps, getApp, cert, ServiceAccount, App } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const initializeAdmin = (): App => {
  if (getApps().length > 0) {
    return getApp();
  }

  const serviceAccount: ServiceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  };

  return initializeApp({
    credential: cert(serviceAccount),
    databaseURL: process.env.FIREBASE_DATABASE_URL,
  });
};

// Only initialize if running on server and credentials are available
let adminApp: App | null = null;
if (
  typeof process !== "undefined" &&
  process.env.FIREBASE_PRIVATE_KEY &&
  process.env.FIREBASE_CLIENT_EMAIL
) {
  try {
    adminApp = initializeAdmin();
  } catch (error) {
    console.warn("⚠️ Failed to initialize Firebase Admin SDK (possibly due to placeholder credentials):", error);
  }
}

export const adminAuth = adminApp ? getAuth(adminApp) : null;
export const adminDb = adminApp ? getFirestore(adminApp) : null;

export default adminApp;
