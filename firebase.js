
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getFirestore,
  doc,
  setDoc,
  onSnapshot
} from
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

import {
  getAuth,
  signInWithEmailAndPassword
} from
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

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

const auctionRef = doc(db, "auctions", "main");

export function login(email, password) {
  return signInWithEmailAndPassword(
    auth,
    email,
    password
  );
}

export function saveAuction(data) {
  return setDoc(auctionRef, data);
}

export function watchAuction(updateUI, onError) {
  return onSnapshot(
    auctionRef,
    snapshot => {
      if (snapshot.exists()) {
        updateUI(snapshot.data());
      }
    },
    onError
  );
}
