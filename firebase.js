import { initializeApp } from
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  onSnapshot,
  serverTimestamp
} from
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged as firebaseAuthStateChanged
} from
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL
} from
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyCdKzNjaCnhqtoII-VZLOUVLbiSGQ6Mips",
  authDomain: "a7-auction.firebaseapp.com",
  projectId: "a7-auction",
  storageBucket: "a7-auction.firebasestorage.app",
  messagingSenderId: "495157780237",
  appId: "1:495157780237:web:991bc985622b9848101a44",
  measurementId: "G-B59F09DT6E"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);
const auctionRef = doc(db, "auctions", "main");

let saveTimer = null;
let latestQueuedState = null;

export function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export function logout() {
  return signOut(auth);
}

export function onAuthStateChanged(callback) {
  return firebaseAuthStateChanged(auth, callback);
}

export function isAdmin() {
  return !!auth.currentUser;
}

export async function getAuction() {
  const snap = await getDoc(auctionRef);
  if (!snap.exists()) return null;
  const value = snap.data();
  return value.state || value;
}

export function saveAuction(data) {
  return setDoc(auctionRef, {
    state: data,
    updatedAt: serverTimestamp()
  });
}

export function watchAuction(updateUI, onError) {
  return onSnapshot(
    auctionRef,
    snapshot => {
      if (snapshot.exists()) updateUI(snapshot.data());
    },
    onError
  );
}

export async function uploadPdf(file) {
  if (!auth.currentUser) throw new Error("Admin sign-in is required to upload the PDF.");
  const pdfRef = ref(storage, "auction/main.pdf");
  await uploadBytes(pdfRef, file, { contentType: "application/pdf" });
  return await getDownloadURL(pdfRef);
}

export function queueSave(data) {
  if (!auth.currentUser) return;
  latestQueuedState = data;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    if (!auth.currentUser || !latestQueuedState) return;
    const payload = latestQueuedState;
    latestQueuedState = null;
    try {
      await saveAuction(payload);
    } catch (error) {
      console.error("Firebase save failed:", error);
      if (window.A7CloudSetStatus) {
        window.A7CloudSetStatus("Save failed · check Firestore rules or document size", false);
      }
    }
  }, 650);
}

export function statusText() {
  return auth.currentUser
    ? "Admin signed in · cloud saving is enabled"
    : "View-only mode · sign in on the admin device to save";
}
