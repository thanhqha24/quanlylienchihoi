// ================= FIREBASE =================

// IMPORT APP

import { initializeApp }

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

// IMPORT AUTH

import {

    getAuth

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// IMPORT FIRESTORE

import {

    getFirestore

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// IMPORT STORAGE

import {

    getStorage

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

// FIREBASE CONFIG

const firebaseConfig = {
  apiKey: "AIzaSyCzS_xthpATtUFZ2rZNVU3U_M98o9zV0EA",
  authDomain: "quanlylienchihoi.firebaseapp.com",
  projectId: "quanlylienchihoi",
  storageBucket: "quanlylienchihoi.firebasestorage.app",
  messagingSenderId: "530498388363",
  appId: "1:530498388363:web:60476c15802d2032222f8e",
  measurementId: "G-WKER9WX65Y"
};

// INITIALIZE APP

const app =
    initializeApp(firebaseConfig);

// EXPORT SERVICES

export const auth =
    getAuth(app);

export const db =
    getFirestore(app);

export const storage =
    getStorage(app);