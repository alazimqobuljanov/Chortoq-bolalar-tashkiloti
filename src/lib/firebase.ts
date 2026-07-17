"use client";

import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";

/**
 * Firebase client config.
 *
 * All values come from NEXT_PUBLIC_* environment variables (see .env.local.example).
 * These values are safe to expose to the browser — that's how the Firebase Web SDK
 * works — but real protection MUST come from Firestore Security Rules + Firebase
 * Authentication, not from hiding this config. See README.md, "Xavfsizlik" section.
 */
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

let app: FirebaseApp | undefined;
let db: Firestore | undefined;

if (isFirebaseConfigured) {
  const existing = getApps()[0];
  app = existing ?? initializeApp(firebaseConfig);
  db = getFirestore(app);
}

export { app, db };
