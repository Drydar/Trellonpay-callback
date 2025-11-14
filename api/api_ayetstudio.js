// api_ayetstudio.js
import admin from "firebase-admin";

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      project_id: process.env.FIREBASE_PROJECT_ID,
      client_email: process.env.FIREBASE_CLIENT_EMAIL,
      private_key: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      client_id: process.env.FIREBASE_CLIENT_ID
    }),
    databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com`
  });
}

const db = admin.firestore();

export default async function handler(req, res) {
  try {
    const { userid, amount } = req.query;

    if (!userid || !amount) {
      return res.status(400).send("Missing parameters");
    }

    // Increment points in Firestore
    const userRef = db.collection("users").doc(userid);
    await userRef.update({
      points: admin.firestore.FieldValue.increment(Number(amount))
    });

    console.log(`Credited ${amount} points to ${userid}`);
    res.status(200).send("OK");
  } catch (err) {
    console.error("Error in callback:", err);
    res.status(500).send("Server error");
  }
}