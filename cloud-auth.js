(function () {
  "use strict";

  const SDK_VERSION = "11.6.0";
  const ALLOWED_PROVIDERS = new Set(["google.com", "password"]);

  let fb = null;
  let app = null;
  let auth = null;
  let db = null;
  let currentUser = null;
  let userDocExists = false;
  let syncTimer = null;
  let announcementsUnsub = null;
  let usersUnsub = null;
  let studentChatsUnsub = null;
  let leaderboardUnsub = null;
  let scoreboardCfgUnsub = null;
  let presenceTimer = null;
  let presenceListenersBound = false;
  let authStateHandler = null;
  let syncStatusHandler = null;

  function getConfigRoot() {
    return window.FIREBASE_APP_CONFIG || {};
  }

  function getAdminEmail() {
    return String(getConfigRoot().adminEmail || "").trim().toLowerCase();
  }

  function isConfigured() {
    const cfg = getConfigRoot().firebase || {};
    const key = String(cfg.apiKey || "").trim();
    const pid = String(cfg.projectId || "").trim();
    return (
      Boolean(key) &&
      Boolean(pid) &&
      !key.startsWith("PASTE_") &&
      !pid.startsWith("PASTE_") &&
      key !== "YOUR_API_KEY" &&
      pid !== "YOUR_PROJECT_ID"
    );
  }

  function isFileOrigin() {
    return window.location.protocol === "file:";
  }

  function setSyncStatus(status, detail) {
    if (typeof syncStatusHandler === "function") {
      syncStatusHandler(status, detail || "");
    }
  }

  function translateAuthError(err) {
    const code = (err && err.code) || "";
    const map = {
      "auth/invalid-credential": "ईमेल या पासवर्ड गलत है। कृपया पुनः जाँचें।",
      "auth/wrong-password": "गलत पासवर्ड। कृपया सही पासवर्ड दर्ज करें।",
      "auth/user-not-found": "इस ईमेल से कोई खाता नहीं मिला। कृपया 'नया खाता' टैब से साइन-अप करें।",
      "auth/email-already-in-use": "यह ईमेल पहले से पंजीकृत है। कृपया लॉगिन टैब से प्रवेश करें।",
      "auth/weak-password": "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।",
      "auth/invalid-email": "कृपया सही ईमेल पता (जैसे name@gmail.com) लिखें।",
      "auth/too-many-requests": "बहुत अधिक प्रयास। कृपया कुछ मिनट बाद पुनः प्रयास करें।",
      "auth/popup-closed-by-user": "Google साइन-इन विंडो बंद कर दी गई। कृपया फिर से प्रयास करें।",
      "auth/popup-blocked": "ब्राउज़र ने पॉप-अप ब्लॉक कर दिया। कृपया इस साइट के लिए Pop-ups Allow करें।",
      "auth/cancelled-popup-request": "पिछली लॉगिन विंडो रद्द हुई, कृपया पुनः क्लिक करें।",
      "auth/unauthorized-domain": "यह डोमेन (जैसे your-project.vercel.app) Firebase Console → Authentication → Settings → Authorized domains में जोड़ा जाना बाकी है।",
      "auth/network-request-failed": "इंटरनेट कनेक्शन नहीं मिल रहा। नेटवर्क जाँचकर पुनः प्रयास करें।",
      "auth/operation-not-allowed": "Firebase Console में यह लॉगिन विकल्प (Google / Email) चालू नहीं है।",
    };
    return map[code] || (err && err.message ? err.message : "लॉगिन प्रक्रिया में त्रुटि हुई।");
  }

  async function ensureSdkLoaded() {
    if (fb) return fb;
    if (!isConfigured()) {
      throw new Error("FIREBASE_NOT_CONFIGURED");
    }
    if (isFileOrigin()) {
      throw new Error("FILE_PROTOCOL_UNSUPPORTED");
    }

    const baseUrl = `https://www.gstatic.com/firebasejs/${SDK_VERSION}`;
    const [appMod, authMod, fsMod] = await Promise.all([
      import(`${baseUrl}/firebase-app.js`),
      import(`${baseUrl}/firebase-auth.js`),
      import(`${baseUrl}/firebase-firestore.js`),
    ]);

    fb = { ...appMod, ...authMod, ...fsMod };
    const cfgRoot = getConfigRoot();
    app = fb.initializeApp(cfgRoot.firebase);
    auth = fb.getAuth(app);
    const dbId = cfgRoot.databaseId && cfgRoot.databaseId !== "(default)" ? cfgRoot.databaseId : undefined;
    db = dbId ? fb.getFirestore(app, dbId) : fb.getFirestore(app);
    return fb;
  }

  function resolveProviderId(user) {
    const raw = user && user.providerData && user.providerData[0] ? user.providerData[0].providerId : "";
    return ALLOWED_PROVIDERS.has(raw) ? raw : "unknown";
  }

  function compactStateForCloud(state) {
    let serialized = JSON.stringify(state);
    if (serialized.length <= 380000) return serialized;
    const trimmed = {
      ...state,
      history: Array.isArray(state.history) ? state.history.slice(0, 80) : [],
    };
    serialized = JSON.stringify(trimmed);
    return serialized.length <= 395000 ? serialized : JSON.stringify({ ...trimmed, history: trimmed.history.slice(0, 25) });
  }

  function computeUserPayload(user, state, rankTitle, includeCreated) {
    const hist = Array.isArray(state.history) ? state.history : [];
    const totalTests = Math.min(100000, Math.max(0, Math.trunc(hist.length)));
    const avgPct =
      totalTests > 0
        ? Math.min(100, Math.max(0, Math.round(hist.reduce((s, h) => s + (Number(h.pct) || 0), 0) / totalTests)))
        : 0;
    const bestPct =
      totalTests > 0
        ? Math.min(100, Math.max(0, Math.round(Math.max(...hist.map((h) => Number(h.pct) || 0)))))
        : 0;
    const xp = Math.min(10000000, Math.max(0, Math.trunc(Number(state.xp) || 0)));
    const targetPct = Math.min(100, Math.max(0, Math.trunc(Number(state.profile && state.profile.targetPct) || 90)));
    const masteredCount = Math.min(5000, Math.max(0, Math.trunc((state.masteredMcqIds || []).length)));
    const secBMasteredCount = Math.min(5000, Math.max(0, Math.trunc((state.secBMastered || []).length)));
    const rawName = (state.profile && state.profile.name) || user.displayName || (user.email ? user.email.split("@")[0] : "");
    const rawPhoto = user.photoURL && /^https?:\/\//i.test(user.photoURL) ? user.photoURL : "";
    const lastTestTitle = hist[0] && hist[0].title ? String(hist[0].title).slice(0, 200) : "";
    const histTimeSec = hist.reduce((s, h) => s + Math.max(0, Math.round(Number(h.elapsedSec) || 0)), 0);
    const statsObj = state && state.profileStats && typeof state.profileStats === "object" ? state.profileStats : {};
    const totalTimeSec = Math.min(100000000, Math.max(0, Math.trunc(Number(statsObj.totalTimeSec) || histTimeSec || 0)));
    const streakObj = state && state.streak && typeof state.streak === "object" ? state.streak : {};
    const streakCount = Math.min(10000, Math.max(0, Math.trunc(Number(streakObj.current) || 0)));
    const bestStreak = Math.min(10000, Math.max(0, Math.trunc(Number(streakObj.best) || 0)));
    const totalLoginDays = Math.min(10000, Math.max(0, Math.trunc(Number(streakObj.totalLoginDays) || 0)));

    const payload = {
      email: String(user.email || "").slice(0, 200),
      displayName: String(rawName || "").slice(0, 120),
      photoURL: String(rawPhoto).slice(0, 600),
      provider: resolveProviderId(user),
      xp,
      rankTitle: String(rankTitle || "नया विद्यार्थी").slice(0, 80),
      targetPct,
      totalTests,
      avgPct,
      bestPct,
      masteredCount,
      secBMasteredCount,
      streakCount,
      bestStreak,
      totalLoginDays,
      totalTimeSec,
      lastTestTitle,
      stateJson: compactStateForCloud(state),
      isOnline: true,
      lastActiveAt: fb.serverTimestamp(),
      updatedAt: fb.serverTimestamp(),
    };

    if (includeCreated) {
      payload.uid = String(user.uid).slice(0, 128);
      payload.createdAt = fb.serverTimestamp();
      payload.lastLoginAt = fb.serverTimestamp();
    }
    return payload;
  }

  async function loadCloudUserState(user) {
    if (!db || !user) return null;
    try {
      const ref = fb.doc(db, "users", user.uid);
      const snap = await fb.getDoc(ref);
      userDocExists = snap.exists();
      if (!snap.exists()) return null;
      const data = snap.data() || {};
      if (typeof data.stateJson === "string" && data.stateJson.length > 2) {
        try {
          return JSON.parse(data.stateJson);
        } catch {
          return null;
        }
      }
      return null;
    } catch (err) {
      setSyncStatus("error", err && err.message ? err.message : "Read failed");
      return null;
    }
  }

  async function saveCloudUserState(user, state, rankTitle, isLoginEvent) {
    if (!db || !fb || !user) return false;
    try {
      setSyncStatus("saving", "क्लाउड सेव हो रहा है...");
      const ref = fb.doc(db, "users", user.uid);
      if (!userDocExists) {
        const snap = await fb.getDoc(ref);
        userDocExists = snap.exists();
      }
      if (!userDocExists) {
        const createData = computeUserPayload(user, state, rankTitle, true);
        await fb.setDoc(ref, createData);
        userDocExists = true;
      } else {
        const updateData = computeUserPayload(user, state, rankTitle, false);
        if (isLoginEvent) {
          updateData.lastLoginAt = fb.serverTimestamp();
        }
        await fb.updateDoc(ref, updateData);
      }
      setSyncStatus("saved", "क्लाउड सिंक सक्रिय");
      return true;
    } catch (err) {
      setSyncStatus("error", err && err.message ? err.message : "Sync failed");
      return false;
    }
  }

  function scheduleCloudSync(getStateFn, getRankFn) {
    if (!currentUser || !db) return;
    if (syncTimer) clearTimeout(syncTimer);
    setSyncStatus("saving", "सेव हो रहा है...");
    syncTimer = setTimeout(() => {
      syncTimer = null;
      const st = getStateFn();
      saveCloudUserState(currentUser, st, getRankFn(st.xp), false);
    }, 900);
  }

  async function init(onAuthChange, onSyncChange) {
    authStateHandler = onAuthChange;
    syncStatusHandler = onSyncChange;

    if (!isConfigured()) {
      onAuthChange({ status: "unconfigured", user: null });
      return;
    }
    if (isFileOrigin()) {
      onAuthChange({ status: "file_origin", user: null });
      return;
    }

    try {
      await ensureSdkLoaded();
      fb.onAuthStateChanged(auth, (user) => {
        currentUser = user || null;
        if (!currentUser) {
          userDocExists = false;
        }
        authStateHandler({ status: user ? "authenticated" : "unauthenticated", user: currentUser });
      });
    } catch (err) {
      onAuthChange({ status: "error", user: null, error: translateAuthError(err) });
    }
  }

  async function loginWithGoogle() {
    await ensureSdkLoaded();
    const provider = new fb.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    return fb.signInWithPopup(auth, provider);
  }

  async function loginWithEmail(email, password) {
    await ensureSdkLoaded();
    return fb.signInWithEmailAndPassword(auth, email, password);
  }

  async function signupWithEmail(name, email, password) {
    await ensureSdkLoaded();
    const cred = await fb.createUserWithEmailAndPassword(auth, email, password);
    if (name && cred.user) {
      await fb.updateProfile(cred.user, { displayName: name });
    }
    return cred;
  }

  async function resetPassword(email) {
    await ensureSdkLoaded();
    return fb.sendPasswordResetEmail(auth, email);
  }

  async function sendVerificationEmail() {
    await ensureSdkLoaded();
    if (!auth.currentUser) throw new Error("Not signed in");
    return fb.sendEmailVerification(auth.currentUser);
  }

  async function updatePresence(isOnline) {
    if (!db || !fb || !currentUser || !userDocExists) return false;
    try {
      await fb.updateDoc(fb.doc(db, "users", currentUser.uid), {
        isOnline: Boolean(isOnline),
        lastActiveAt: fb.serverTimestamp(),
        updatedAt: fb.serverTimestamp(),
      });
      return true;
    } catch {
      return false;
    }
  }

  function stopPresenceHeartbeat() {
    if (presenceTimer) {
      clearInterval(presenceTimer);
      presenceTimer = null;
    }
  }

  function startPresenceHeartbeat() {
    stopPresenceHeartbeat();
    if (!currentUser) return;
    if (document.visibilityState !== "hidden") {
      updatePresence(true);
    }
    presenceTimer = setInterval(() => {
      if (currentUser && document.visibilityState === "visible") {
        updatePresence(true);
      }
    }, 45000);

    if (!presenceListenersBound) {
      presenceListenersBound = true;
      document.addEventListener("visibilitychange", () => {
        if (!currentUser) return;
        updatePresence(document.visibilityState === "visible");
      });
      window.addEventListener("pagehide", () => {
        if (currentUser) updatePresence(false);
      });
    }
  }

  async function logout() {
    if (syncTimer) {
      clearTimeout(syncTimer);
      syncTimer = null;
    }
    stopPresenceHeartbeat();
    await updatePresence(false);
    if (announcementsUnsub) {
      announcementsUnsub();
      announcementsUnsub = null;
    }
    if (usersUnsub) {
      usersUnsub();
      usersUnsub = null;
    }
    if (studentChatsUnsub) {
      studentChatsUnsub();
      studentChatsUnsub = null;
    }
    if (leaderboardUnsub) {
      leaderboardUnsub();
      leaderboardUnsub = null;
    }
    if (scoreboardCfgUnsub) {
      scoreboardCfgUnsub();
      scoreboardCfgUnsub = null;
    }
    currentUser = null;
    userDocExists = false;
    if (auth && fb) {
      await fb.signOut(auth);
    }
  }

  function isAdminUser(user = currentUser) {
    const admin = getAdminEmail();
    return Boolean(user && admin && String(user.email || "").trim().toLowerCase() === admin);
  }

  function isVerifiedAdmin(user = currentUser) {
    return isAdminUser(user) && Boolean(user && user.emailVerified);
  }

  async function fetchAllUsersForAdmin() {
    await ensureSdkLoaded();
    if (!isVerifiedAdmin()) {
      throw new Error("ADMIN_EMAIL_NOT_VERIFIED");
    }
    const q = fb.query(fb.collection(db, "users"), fb.orderBy("updatedAt", "desc"));
    const snap = await fb.getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  function tsToMillis(ts) {
    if (!ts) return 0;
    if (typeof ts.toMillis === "function") return ts.toMillis();
    if (typeof ts.toDate === "function") return ts.toDate().getTime();
    const n = new Date(ts).getTime();
    return Number.isFinite(n) ? n : 0;
  }

  function sanitizeOptionsList(options) {
    if (!Array.isArray(options)) return [];
    return options
      .map((x) => String(x || "").trim().slice(0, 200))
      .filter(Boolean)
      .slice(0, 4);
  }

  /** Publish or update an admin broadcast/update/poll document in `announcements/{id}`. */
  async function publishAnnouncement(input) {
    await ensureSdkLoaded();
    if (!isVerifiedAdmin()) throw new Error("ADMIN_EMAIL_NOT_VERIFIED");

    const annId = String(input.id || "broadcast_" + Date.now())
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .slice(0, 100);
    const type = ["announcement", "update", "poll"].includes(input.type) ? input.type : "announcement";
    const options = type === "poll" ? sanitizeOptionsList(input.options) : [];
    const ref = fb.doc(db, "announcements", annId);
    const existing = await fb.getDoc(ref);

    const common = {
      type,
      badge: String(input.badge || "").trim().slice(0, 40),
      title: String(input.title || "").trim().slice(0, 160),
      body: String(input.body || "").trim().slice(0, 1500),
      options,
      active: Boolean(input.active),
      version: Math.min(1000000, Math.max(1, Math.trunc(Number(input.version) || 1))),
      createdBy: String((currentUser && currentUser.email) || getAdminEmail()).slice(0, 200),
      updatedAt: fb.serverTimestamp(),
    };

    if (!existing.exists()) {
      await fb.setDoc(ref, { id: annId, ...common, createdAt: fb.serverTimestamp() });
    } else {
      await fb.updateDoc(ref, common);
    }
    return annId;
  }

  async function deleteAnnouncement(annId) {
    await ensureSdkLoaded();
    if (!isVerifiedAdmin()) throw new Error("ADMIN_EMAIL_NOT_VERIFIED");
    const votesSnap = await fb.getDocs(fb.collection(db, "announcements", annId, "votes"));
    await Promise.allSettled(votesSnap.docs.map((d) => fb.deleteDoc(d.ref)));
    await fb.deleteDoc(fb.doc(db, "announcements", annId));
  }

  async function fetchAnnouncements() {
    await ensureSdkLoaded();
    const snap = await fb.getDocs(fb.collection(db, "announcements"));
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => tsToMillis(b.updatedAt || b.createdAt) - tsToMillis(a.updatedAt || a.createdAt));
  }

  function subscribeAnnouncements(onUpdate) {
    if (!db || !fb) return () => {};
    if (announcementsUnsub) {
      announcementsUnsub();
      announcementsUnsub = null;
    }
    announcementsUnsub = fb.onSnapshot(
      fb.collection(db, "announcements"),
      (snap) => {
        const items = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => tsToMillis(b.updatedAt || b.createdAt) - tsToMillis(a.updatedAt || a.createdAt));
        onUpdate(items);
      },
      () => {}
    );
    return announcementsUnsub;
  }

  async function fetchPollVotes(annId) {
    await ensureSdkLoaded();
    const snap = await fb.getDocs(fb.collection(db, "announcements", annId, "votes"));
    const counts = [0, 0, 0, 0];
    let myVote = null;
    const uid = currentUser ? currentUser.uid : null;
    snap.docs.forEach((d) => {
      const data = d.data() || {};
      const idx = Number(data.optionIndex);
      if (Number.isInteger(idx) && idx >= 0 && idx <= 3) counts[idx] += 1;
      if (uid && d.id === uid) myVote = idx;
    });
    return { counts, total: snap.size, myVote };
  }

  async function castPollVote(annId, optionIndex) {
    await ensureSdkLoaded();
    if (!currentUser) throw new Error("NOT_AUTHENTICATED");
    const idx = Math.trunc(Number(optionIndex));
    if (idx < 0 || idx > 3) throw new Error("INVALID_OPTION");
    const ref = fb.doc(db, "announcements", annId, "votes", currentUser.uid);
    const snap = await fb.getDoc(ref);
    if (!snap.exists()) {
      await fb.setDoc(ref, { uid: currentUser.uid, optionIndex: idx, votedAt: fb.serverTimestamp() });
    } else {
      await fb.updateDoc(ref, { optionIndex: idx, votedAt: fb.serverTimestamp() });
    }
  }

  async function sendSupportMessage(category, messageText, senderName) {
    await ensureSdkLoaded();
    if (!currentUser) throw new Error("NOT_AUTHENTICATED");
    const allowedCats = ["तकनीकी समस्या", "प्रश्न/उत्तर त्रुटि", "लॉगिन/डेटा समस्या", "सुझाव"];
    const cat = allowedCats.includes(category) ? category : "तकनीकी समस्या";
    const cleanMsg = String(messageText || "").trim().slice(0, 1000);
    if (!cleanMsg) throw new Error("EMPTY_MESSAGE");

    const expiresMs = Date.now() + 24 * 60 * 60 * 1000;
    const ref = fb.doc(fb.collection(db, "supportMessages"));
    await fb.setDoc(ref, {
      uid: String(currentUser.uid).slice(0, 128),
      senderName: String(senderName || currentUser.displayName || "").trim().slice(0, 120),
      senderEmail: String(currentUser.email || "").slice(0, 200),
      category: cat,
      message: cleanMsg,
      adminReply: "",
      createdAt: fb.serverTimestamp(),
      expiresAt: fb.Timestamp.fromMillis(expiresMs),
    });
    return ref.id;
  }

  /** Fetch non-expired messages (<24h) and purge expired docs automatically. */
  async function fetchSupportMessagesWithAutoPurge(forAdmin) {
    await ensureSdkLoaded();
    if (!currentUser) return [];
    const nowMs = Date.now();
    const colRef = fb.collection(db, "supportMessages");
    const q = forAdmin ? colRef : fb.query(colRef, fb.where("uid", "==", currentUser.uid));
    const snap = await fb.getDocs(q);
    const active = [];
    const expiredRefs = [];

    snap.docs.forEach((d) => {
      const data = { id: d.id, ...d.data() };
      const expMs = tsToMillis(data.expiresAt);
      if (expMs > 0 && expMs <= nowMs) {
        expiredRefs.push(d.ref);
      } else {
        active.push(data);
      }
    });

    if (expiredRefs.length > 0) {
      await Promise.allSettled(expiredRefs.map((ref) => fb.deleteDoc(ref)));
    }
    return active.sort((a, b) => tsToMillis(b.createdAt) - tsToMillis(a.createdAt));
  }

  async function replySupportMessage(msgId, replyText) {
    await ensureSdkLoaded();
    if (!isVerifiedAdmin()) throw new Error("ADMIN_EMAIL_NOT_VERIFIED");
    await fb.updateDoc(fb.doc(db, "supportMessages", msgId), {
      adminReply: String(replyText || "").trim().slice(0, 1000),
      repliedAt: fb.serverTimestamp(),
    });
  }

  async function deleteSupportMessage(msgId) {
    await ensureSdkLoaded();
    if (!currentUser) throw new Error("NOT_AUTHENTICATED");
    await fb.deleteDoc(fb.doc(db, "supportMessages", msgId));
  }

  function subscribeUsersForAdmin(onUpdate) {
    if (!db || !fb || !isVerifiedAdmin()) return () => {};
    if (usersUnsub) {
      usersUnsub();
      usersUnsub = null;
    }
    const q = fb.query(fb.collection(db, "users"), fb.orderBy("updatedAt", "desc"));
    usersUnsub = fb.onSnapshot(
      q,
      (snap) => {
        onUpdate(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      () => {}
    );
    return usersUnsub;
  }

  function unsubscribeUsersForAdmin() {
    if (usersUnsub) {
      usersUnsub();
      usersUnsub = null;
    }
  }

  // ---------- Student-to-Student Discussion Chat (Non-PII) ----------
  const ALLOWED_CHAT_CHANNELS = new Set(["general", "stat", "acc", "eco", "ba"]);

  async function sendStudentChatMessage(input) {
    await ensureSdkLoaded();
    if (!currentUser) throw new Error("NOT_AUTHENTICATED");
    const cleanText = String((input && input.text) || "").trim().slice(0, 1000);
    if (!cleanText) throw new Error("EMPTY_MESSAGE");

    const chRaw = String((input && input.channel) || "general").trim();
    const channel = ALLOWED_CHAT_CHANNELS.has(chRaw) ? chRaw : "general";
    const fallbackName = currentUser.displayName || (currentUser.email ? currentUser.email.split("@")[0] : "छात्र");
    const senderName = String((input && input.senderName) || fallbackName).trim().slice(0, 80) || "छात्र";
    const senderRank = String((input && input.senderRank) || "").trim().slice(0, 80);
    const senderStreak = Math.min(10000, Math.max(0, Math.trunc(Number(input && input.senderStreak) || 0)));
    const questionRef = String((input && input.questionRef) || "").trim().slice(0, 160);
    const replyToId = String((input && input.replyToId) || "").trim().slice(0, 100);
    const replyPreview = String((input && input.replyPreview) || "").trim().slice(0, 220);

    const ref = fb.doc(fb.collection(db, "studentChats"));
    await fb.setDoc(ref, {
      uid: String(currentUser.uid).slice(0, 128),
      senderName,
      senderRank,
      senderStreak,
      isAdminSender: Boolean(isVerifiedAdmin()),
      channel,
      questionRef,
      replyToId,
      replyPreview,
      text: cleanText,
      createdAt: fb.serverTimestamp(),
    });
    return ref.id;
  }

  function mapStudentChatDocs(docs) {
    return docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (tsToMillis(a.createdAt) || Date.now()) - (tsToMillis(b.createdAt) || Date.now()));
  }

  async function fetchStudentChats(maxCount = 80) {
    await ensureSdkLoaded();
    if (!currentUser) return [];
    const lim = Math.min(120, Math.max(10, Math.trunc(Number(maxCount) || 80)));
    const q = fb.query(fb.collection(db, "studentChats"), fb.orderBy("createdAt", "desc"), fb.limit(lim));
    const snap = await fb.getDocs(q);
    return mapStudentChatDocs(snap.docs);
  }

  function subscribeStudentChats(onUpdate, onError) {
    if (!db || !fb || !currentUser) return () => {};
    if (studentChatsUnsub) {
      studentChatsUnsub();
      studentChatsUnsub = null;
    }
    const q = fb.query(fb.collection(db, "studentChats"), fb.orderBy("createdAt", "desc"), fb.limit(80));
    studentChatsUnsub = fb.onSnapshot(
      q,
      (snap) => {
        onUpdate(mapStudentChatDocs(snap.docs));
      },
      (err) => {
        if (typeof onError === "function") onError(err);
      }
    );
    return unsubscribeStudentChats;
  }

  function unsubscribeStudentChats() {
    if (studentChatsUnsub) {
      studentChatsUnsub();
      studentChatsUnsub = null;
    }
  }

  async function deleteStudentChatMessage(msgId) {
    await ensureSdkLoaded();
    if (!currentUser) throw new Error("NOT_AUTHENTICATED");
    await fb.deleteDoc(fb.doc(db, "studentChats", msgId));
  }

  // ---------- Weekly XP Scoreboard / Leaderboard (Non-PII) ----------
  const ALLOWED_LB_SUBJECTS = new Set(["stat", "acc", "eco", "ba"]);

  function fallbackIstWeekKey() {
    const d = new Date(Date.now() + 19800000);
    const daysSinceMon = (d.getUTCDay() + 6) % 7;
    d.setUTCDate(d.getUTCDate() - daysSinceMon);
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  async function syncLeaderboardEntry(entry) {
    if (!db || !fb || !currentUser) return false;
    try {
      const fallbackName = currentUser.displayName || (currentUser.email ? currentUser.email.split("@")[0] : "छात्र");
      const weekKeyRaw = String((entry && entry.weekKey) || "").trim();
      const weekKey = /^20\d{2}-\d{2}-\d{2}$/.test(weekKeyRaw) ? weekKeyRaw : fallbackIstWeekKey();
      const favRaw = String((entry && entry.favSubject) || "stat").trim();
      const payload = {
        uid: String(currentUser.uid).slice(0, 128),
        displayName: String((entry && entry.displayName) || fallbackName).trim().slice(0, 80) || "छात्र",
        rankTitle: String((entry && entry.rankTitle) || "").trim().slice(0, 80),
        favSubject: ALLOWED_LB_SUBJECTS.has(favRaw) ? favRaw : "stat",
        streakCount: Math.min(10000, Math.max(0, Math.trunc(Number(entry && entry.streakCount) || 0))),
        totalXp: Math.min(10000000, Math.max(0, Math.trunc(Number(entry && entry.totalXp) || 0))),
        weeklyXp: Math.min(10000000, Math.max(0, Math.trunc(Number(entry && entry.weeklyXp) || 0))),
        weekKey,
        totalTests: Math.min(100000, Math.max(0, Math.trunc(Number(entry && entry.totalTests) || 0))),
        updatedAt: fb.serverTimestamp(),
      };
      await fb.setDoc(fb.doc(db, "leaderboard", currentUser.uid), payload);
      return true;
    } catch {
      return false;
    }
  }

  async function fetchLeaderboard(maxCount = 500) {
    await ensureSdkLoaded();
    if (!currentUser) return [];
    const lim = Math.min(500, Math.max(10, Math.trunc(Number(maxCount) || 500)));
    const q = fb.query(fb.collection(db, "leaderboard"), fb.orderBy("updatedAt", "desc"), fb.limit(lim));
    const snap = await fb.getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  function subscribeLeaderboard(onUpdate, onError) {
    if (!db || !fb || !currentUser) return () => {};
    if (leaderboardUnsub) {
      leaderboardUnsub();
      leaderboardUnsub = null;
    }
    const q = fb.query(fb.collection(db, "leaderboard"), fb.orderBy("updatedAt", "desc"), fb.limit(500));
    leaderboardUnsub = fb.onSnapshot(
      q,
      (snap) => {
        onUpdate(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      (err) => {
        if (typeof onError === "function") onError(err);
      }
    );
    return unsubscribeLeaderboard;
  }

  function unsubscribeLeaderboard() {
    if (leaderboardUnsub) {
      leaderboardUnsub();
      leaderboardUnsub = null;
    }
  }

  /** Admin-only backfill of non-PII leaderboard entries for all registered students (including offline users). */
  async function backfillLeaderboardEntries(entries) {
    await ensureSdkLoaded();
    if (!isVerifiedAdmin()) return 0;
    const list = Array.isArray(entries) ? entries : [];
    if (list.length === 0) return 0;
    let written = 0;
    const tasks = list.map(async (entry) => {
      const targetUid = String((entry && entry.uid) || "").trim().slice(0, 128);
      if (!targetUid) return;
      const weekKeyRaw = String((entry && entry.weekKey) || "").trim();
      const weekKey = /^20\d{2}-\d{2}-\d{2}$/.test(weekKeyRaw) ? weekKeyRaw : fallbackIstWeekKey();
      const favRaw = String((entry && entry.favSubject) || "stat").trim();
      const payload = {
        uid: targetUid,
        displayName: String((entry && entry.displayName) || "अनाम छात्र").trim().slice(0, 80) || "अनाम छात्र",
        rankTitle: String((entry && entry.rankTitle) || "नया विद्यार्थी").trim().slice(0, 80),
        favSubject: ALLOWED_LB_SUBJECTS.has(favRaw) ? favRaw : "stat",
        streakCount: Math.min(10000, Math.max(0, Math.trunc(Number(entry && entry.streakCount) || 0))),
        totalXp: Math.min(10000000, Math.max(0, Math.trunc(Number(entry && entry.totalXp) || 0))),
        weeklyXp: Math.min(10000000, Math.max(0, Math.trunc(Number(entry && entry.weeklyXp) || 0))),
        weekKey,
        totalTests: Math.min(100000, Math.max(0, Math.trunc(Number(entry && entry.totalTests) || 0))),
        updatedAt: fb.serverTimestamp(),
      };
      try {
        await fb.setDoc(fb.doc(db, "leaderboard", targetUid), payload);
        written += 1;
      } catch {}
    });
    await Promise.allSettled(tasks);
    return written;
  }

  // ---------- Admin Star Override Config (Non-PII appConfig/scoreboard) ----------
  const ALLOWED_STAR_MODES = new Set(["auto", "manual", "none"]);

  async function fetchScoreboardConfig() {
    await ensureSdkLoaded();
    if (!currentUser) return null;
    try {
      const snap = await fb.getDoc(fb.doc(db, "appConfig", "scoreboard"));
      return snap.exists() ? snap.data() : null;
    } catch {
      return null;
    }
  }

  function subscribeScoreboardConfig(onUpdate, onError) {
    if (!db || !fb || !currentUser) return () => {};
    if (scoreboardCfgUnsub) {
      scoreboardCfgUnsub();
      scoreboardCfgUnsub = null;
    }
    scoreboardCfgUnsub = fb.onSnapshot(
      fb.doc(db, "appConfig", "scoreboard"),
      (snap) => {
        onUpdate(snap.exists() ? snap.data() : null);
      },
      (err) => {
        if (typeof onError === "function") onError(err);
      }
    );
    return unsubscribeScoreboardConfig;
  }

  function unsubscribeScoreboardConfig() {
    if (scoreboardCfgUnsub) {
      scoreboardCfgUnsub();
      scoreboardCfgUnsub = null;
    }
  }

  async function setScoreboardStarConfig(input) {
    await ensureSdkLoaded();
    if (!isVerifiedAdmin()) throw new Error("ADMIN_EMAIL_NOT_VERIFIED");
    const rawMode = ALLOWED_STAR_MODES.has(input && input.mode) ? input.mode : "auto";
    const normSlot = (uidVal, nameVal, subVal) => {
      const uid = String(uidVal || "").trim().slice(0, 128);
      const name = uid ? String(nameVal || "छात्र").trim().slice(0, 80) || "छात्र" : "";
      const sub = ALLOWED_LB_SUBJECTS.has(subVal) ? subVal : "stat";
      return { uid, name, sub };
    };
    let s1 = rawMode === "manual" ? normSlot(input && input.top1Uid, input && input.top1Name, input && input.top1Sub) : { uid: "", name: "", sub: "stat" };
    let s2 = rawMode === "manual" ? normSlot(input && input.top2Uid, input && input.top2Name, input && input.top2Sub) : { uid: "", name: "", sub: "stat" };
    let s3 = rawMode === "manual" ? normSlot(input && input.top3Uid, input && input.top3Name, input && input.top3Sub) : { uid: "", name: "", sub: "stat" };
    if (s2.uid && s2.uid === s1.uid) s2 = { uid: "", name: "", sub: "stat" };
    if (s3.uid && (s3.uid === s1.uid || s3.uid === s2.uid)) s3 = { uid: "", name: "", sub: "stat" };
    const mode = rawMode === "manual" && !s1.uid && !s2.uid && !s3.uid ? "auto" : rawMode;
    const weekKeyRaw = String((input && input.weekKey) || "").trim();
    const weekKey = /^20\d{2}-\d{2}-\d{2}$/.test(weekKeyRaw) ? weekKeyRaw : fallbackIstWeekKey();

    const payload = {
      mode,
      top1Uid: s1.uid,
      top1Name: s1.name,
      top1Sub: s1.sub,
      top2Uid: s2.uid,
      top2Name: s2.name,
      top2Sub: s2.sub,
      top3Uid: s3.uid,
      top3Name: s3.name,
      top3Sub: s3.sub,
      weekKey,
      updatedBy: String(currentUser.email || "").slice(0, 200),
      updatedAt: fb.serverTimestamp(),
    };
    await fb.setDoc(fb.doc(db, "appConfig", "scoreboard"), payload);
    return payload;
  }

  window.CLOUD_AUTH = {
    init,
    isConfigured,
    isFileOrigin,
    getAdminEmail,
    getCurrentUser: () => currentUser,
    isAdminUser,
    isVerifiedAdmin,
    loginWithGoogle,
    loginWithEmail,
    signupWithEmail,
    resetPassword,
    sendVerificationEmail,
    logout,
    loadCloudUserState,
    saveCloudUserState,
    scheduleCloudSync,
    fetchAllUsersForAdmin,
    subscribeUsersForAdmin,
    unsubscribeUsersForAdmin,
    updatePresence,
    startPresenceHeartbeat,
    stopPresenceHeartbeat,
    publishAnnouncement,
    deleteAnnouncement,
    fetchAnnouncements,
    subscribeAnnouncements,
    fetchPollVotes,
    castPollVote,
    sendSupportMessage,
    fetchMySupportMessages: () => fetchSupportMessagesWithAutoPurge(false),
    fetchAllSupportMessagesForAdmin: () => fetchSupportMessagesWithAutoPurge(true),
    replySupportMessage,
    deleteSupportMessage,
    sendStudentChatMessage,
    fetchStudentChats,
    subscribeStudentChats,
    unsubscribeStudentChats,
    deleteStudentChatMessage,
    syncLeaderboardEntry,
    fetchLeaderboard,
    subscribeLeaderboard,
    unsubscribeLeaderboard,
    backfillLeaderboardEntries,
    fetchScoreboardConfig,
    subscribeScoreboardConfig,
    unsubscribeScoreboardConfig,
    setScoreboardStarConfig,
    translateAuthError,
  };
})();
