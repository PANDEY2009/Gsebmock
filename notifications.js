
(function () {
  "use strict";

  const VAPID_KEY =
    "BGaL8VUl_WhwN1vw600ls2Aj2kjUY1oGSZjyQ2HxF72C4YrB96jZu0TLcVbzUBpxdr3Cp2xLDVQ_Ykaz4i1ncxg";

  const appShell = document.getElementById("app-shell");
  if (!appShell) return;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "🔔 Notification चालू करें";

  Object.assign(button.style, {
    position: "fixed",
    right: "16px",
    bottom: "18px",
    zIndex: "99999",
    padding: "12px 16px",
    border: "0",
    borderRadius: "24px",
    background: "#2563eb",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "600",
    boxShadow: "0 3px 12px #0003",
    cursor: "pointer",
    display: "none"
  });

  appShell.appendChild(button);

  function updateButton() {
    const user = window.CLOUD_AUTH?.getCurrentUser();
    const loggedIn = user && !appShell.classList.contains("hidden");

    button.style.display = loggedIn ? "block" : "none";

    if (loggedIn && "Notification" in window &&
        Notification.permission === "granted") {
      button.textContent = "🔔 Notifications चालू हैं";
    } else {
      button.textContent = "🔔 Notification चालू करें";
    }
  }

  setInterval(updateButton, 1500);
  updateButton();

  button.addEventListener("click", async function () {
    try {
      const user = window.CLOUD_AUTH?.getCurrentUser();

      if (!user) {
        alert("पहले Login करें।");
        return;
      }

      if (!("Notification" in window) ||
          !("serviceWorker" in navigator)) {
        alert("इस Browser में Push Notification उपलब्ध नहीं है।");
        return;
      }

      if (!window.isSecureContext) {
        throw new Error("HTTPS वेबसाइट पर ही Notification चालू होगा।");
      }

      const permission = await Notification.requestPermission();

      if (permission !== "granted") {
        alert("Notification की अनुमति नहीं मिली।");
        return;
      }

      button.disabled = true;
      button.textContent = "कृपया इंतज़ार करें...";

      const registration = await navigator.serviceWorker.register(
        "/firebase-messaging-sw.js"
      );

      const base =
        "https://www.gstatic.com/firebasejs/11.6.0";

      const [appSDK, messagingSDK] = await Promise.all([
        import(base + "/firebase-app.js"),
        import(base + "/firebase-messaging.js")
      ]);

      const app = appSDK.getApp();
      const messaging = messagingSDK.getMessaging(app);

      const token = await messagingSDK.getToken(messaging, {
        vapidKey: VAPID_KEY,
        serviceWorkerRegistration: registration
      });

      if (!token) {
        throw new Error("FCM Token नहीं मिला।");
      }

      const idToken = await user.getIdToken();

      const response = await fetch("/api/send-notification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + idToken
        },
        body: JSON.stringify({
          action: "register",
          token: token
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Token सेव नहीं हुआ।");
      }

      alert("Notification सफलतापूर्वक चालू हो गया! 🔔");
      button.textContent = "🔔 Notifications चालू हैं";

    } catch (error) {
      console.error("FCM Error:", error);
      alert("Notification चालू नहीं हुआ: " + error.message);
      button.textContent = "🔔 फिर कोशिश करें";
    } finally {
      button.disabled = false;
    }
  });
})();
