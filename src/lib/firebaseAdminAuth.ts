import { getAuth } from "firebase-admin/auth";
import { adminApp } from "./firebaseAdminApp";

export const adminAuth = adminApp ? getAuth(adminApp) : null;
