
(function () {
  "use strict";

  const VAPID_KEY =
    "BGaL8VUl_WhwN1vw600ls2Aj2kjUY1oGSZjyQ2HxF72C4YrB96jZu0TLcVbzUBpxdr3Cp2xLDVQ_Ykaz4i1ncxg";

  const appShell = document.getElementById("app-shell");
  const topbarRight = document.querySelector(".topbar-right");
  const moreMenuWrap = document.getElementById("more-menu-wrap");

  if (!appShell || !topbarRight || !moreMenuWrap) return;

  // Header Bell Button
  const button = document.createElement("button");
  button.type = "button";
  button.id = "fcm-push-btn";
  button.className = "icon-btn";
  button.textContent = "🔔";
  button.title = "Push Notification चालू करें";
  button.setAttribute("aria-label", "Push Notification चालू करें");

  Object.assign(button.style, {
    width: "42px",
    height: "42px",
    minWidth: "42px",
    fontSize: "21px",
    marginRight: "8px",
    display: "none",
    position: "relative",
    cursor: "pointer"
  });

  // Three-dot menu के ठीक पहले Bell
  topbarRight.insertBefore(button, moreMenuWrap);

  function updateButton() {
    const user = window.CLOUD_AUTH?.getCurrentUser();
    const loggedIn =
      Boolean(user) && !appShell.classList.contains("hidden");

    button.style.display = loggedIn ? "inline-flex" : "none";

    if ("Notification" in window &&
        Notification.permission === "granted") {
      button.title = "Notifications चालू हैं";
      button.setAttribute("aria-label", "Notifications चालू हैं");
    } else {
      button.title = "Push Notification चालू करें";
      button.setAttribute("aria-label", "Push Notification चालू करें");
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

      if (Notification.permission === "denied") {
        alert(
          "आपने पहले Notification Block किया है। " +
          "Browser की Site Settings में जाकर इसे Allow करें।"
        );
        return;
      }

      button.disabled = true;
      button.textContent = "⏳";

      const permission = await Notification.requestPermission();

      if (permission !== "granted") {
        alert("Notification की अनुमति नहीं मिली।");
        return;
      }

      const registration =
        await navigator.serviceWorker.register(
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
        throw new Error(
          result.error || "Token Firebase में सेव नहीं हुआ।"
        );
      }

      button.textContent = "🔔";
      button.title = "Notifications चालू हैं";

      alert("Push Notification सफलतापूर्वक चालू हो गया!");

    } catch (error) {
      console.error("FCM Error:", error);

      alert(
        "Notification चालू नहीं हुआ: " + error.message
      );

    } finally {
      button.disabled = false;
      button.textContent = "🔔";
      updateButton();
    }
  });
})();
