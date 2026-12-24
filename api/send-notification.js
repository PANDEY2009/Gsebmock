
const { initializeApp, cert, getApps } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { getMessaging } = require("firebase-admin/messaging");

const ADMIN_EMAIL = "viralpandey5@gmail.com";

function getFirebase() {
  if (!process.env.FIREBASE_SERVICE_ACCOUNT) {
    throw new Error("Firebase credentials missing");
  }

  const serviceAccount = JSON.parse(
    process.env.FIREBASE_SERVICE_ACCOUNT
  );

  const app = getApps().length
    ? getApps()[0]
    : initializeApp({ credential: cert(serviceAccount) });

  return {
    auth: getAuth(app),
    db: getFirestore(app),
    messaging: getMessaging(app)
  };
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const header = req.headers.authorization || "";
    const idToken = header.startsWith("Bearer ")
      ? header.slice(7)
      : "";

    if (!idToken) {
      return res.status(401).json({ error: "Login required" });
    }

    const { auth, db, messaging } = getFirebase();
    const decoded = await auth.verifyIdToken(idToken);

    const email = String(decoded.email || "").toLowerCase();

    if (!decoded.email_verified || email !== ADMIN_EMAIL) {
      // Students may register their own notification token.
      if (req.body?.action !== "register") {
        return res.status(403).json({ error: "Admin only" });
      }
    }

    if (req.body?.action === "register") {
      const token = String(req.body.token || "").trim();

      if (token.length < 50 || token.length > 4096) {
        return res.status(400).json({ error: "Invalid token" });
      }

      await db.collection("fcmTokens").doc(decoded.uid).set({
        uid: decoded.uid,
        token,
        email: String(decoded.email || "").slice(0, 200),
        updatedAt: FieldValue.serverTimestamp()
      });

      return res.status(200).json({ success: true });
    }

    if (req.body?.action !== "send") {
      return res.status(400).json({ error: "Invalid action" });
    }

    if (!decoded.email_verified || email !== ADMIN_EMAIL) {
      return res.status(403).json({ error: "Admin only" });
    }

    const title = String(req.body.title || "GSEB Commerce Update").trim().slice(0, 100);
    const body = String(req.body.body || "").trim().slice(0, 300);

    if (!body) {
      return res.status(400).json({ error: "Message required" });
    }

    const snapshot = await db.collection("fcmTokens").get();
    const tokens = snapshot.docs
      .map(doc => ({
        id: doc.id,
        token: doc.data().token
      }))
      .filter(item => typeof item.token === "string" && item.token.length > 0);

    let sent = 0;
    let failed = 0;

    for (let i = 0; i < tokens.length; i += 500) {
      const batch = tokens.slice(i, i + 500);

      const result = await messaging.sendEachForMulticast({
        tokens: batch.map(item => item.token),
        notification: { title, body },
        webpush: {
          notification: {
            title,
            body,
            icon: "/logo.png"
          },
          fcmOptions: {
            link: "https://gsebmock.vercel.app/"
          }
        }
      });

      sent += result.successCount;
      failed += result.failureCount;

      const invalid = [];
      result.responses.forEach((response, index) => {
        if (
          !response.success &&
          [
            "messaging/registration-token-not-registered",
            "messaging/invalid-registration-token"
          ].includes(response.error?.code)
        ) {
          invalid.push(batch[index].id);
        }
      });

      await Promise.all(
        invalid.map(id => db.collection("fcmTokens").doc(id).delete())
      );
    }

    return res.status(200).json({
      success: true,
      sent,
      failed
    });

  } catch (error) {
    console.error("Notification error:", error.message);
    return res.status(500).json({ error: "Notification service failed" });
  }
};

