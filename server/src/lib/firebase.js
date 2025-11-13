import admin from 'firebase-admin';

const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID ?? process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY
  ? process.env.FIREBASE_ADMIN_PRIVATE_KEY.replace(/\\n/g, '\n')
  : undefined;

if (!projectId || !clientEmail || !privateKey) {
  console.warn(
    'Firebase Admin credentials are not fully configured. Authentication-protected endpoints will fail until all FIREBASE_ADMIN_* environment variables are provided.',
  );
}

let adminApp;
if (!admin.apps.length && projectId && clientEmail && privateKey) {
  try {
    adminApp = admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      }),
      projectId,  // Explicit for clarity
    }, 'freelance-server');  // Named app to avoid conflicts

    console.log('Firebase Admin initialized successfully!');
  } catch (error) {
    console.error('Failed to initialize Firebase Admin:', error);
  }
}

export default adminApp || admin;  // Export the app or fallback to default admin