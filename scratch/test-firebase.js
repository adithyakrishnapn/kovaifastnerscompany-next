const fs = require('fs');
const path = require('path');

// Read .env.local
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const match = line.match(/^\s*([\w.\-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || '';
      // Remove surrounding quotes
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.substring(1, value.length - 1);
      } else if (value.startsWith("'") && value.endsWith("'")) {
        value = value.substring(1, value.length - 1);
      }
      // Replace escaped newlines
      value = value.replace(/\\n/g, '\n');
      process.env[key] = value;
    }
  });
}

console.log("PROJECT_ID:", process.env.FIREBASE_PROJECT_ID);
console.log("CLIENT_EMAIL:", process.env.FIREBASE_CLIENT_EMAIL);
console.log("PRIVATE_KEY length:", process.env.FIREBASE_PRIVATE_KEY ? process.env.FIREBASE_PRIVATE_KEY.length : 0);

const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

try {
  const serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  };

  const app = initializeApp({
    credential: cert(serviceAccount),
    databaseURL: process.env.FIREBASE_DATABASE_URL,
  });

  const db = getFirestore(app);
  console.log("Firebase initialized successfully.");

  // Try to query analytics collection
  db.collection("analytics").doc("counters").get()
    .then(doc => {
      console.log("Success querying analytics doc!");
      if (doc.exists) {
        console.log("Counters data:", doc.data());
      } else {
        console.log("Counters doc does not exist.");
      }
      // Try to query enquiries size
      return db.collection("enquiries").get();
    })
    .then(snap => {
      console.log("Success querying enquiries! Count:", snap.size);
      // Try to query blogs size
      return db.collection("blogs").get();
    })
    .then(snap => {
      console.log("Success querying blogs! Count:", snap.size);
      process.exit(0);
    })
    .catch(err => {
      console.error("Firestore query error:", err);
      process.exit(1);
    });
} catch (err) {
  console.error("Initialization error:", err);
  process.exit(1);
}
