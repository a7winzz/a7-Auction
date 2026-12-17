import { initializeApp } from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getFirestore, doc, setDoc, onSnapshot } from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword } from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const auctionRef = doc(db, "auctions", "main");

export function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export function saveAuction(state) {
  return setDoc(auctionRef, state);
}

export function watchAuction(updateUI, onError) {
  return onSnapshot(auctionRef, snapshot => {
    if (snapshot.exists()) updateUI(snapshot.data());
  }, onError);
}
