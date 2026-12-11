import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getDatabase, ref, push, set } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

// তোমার Firebase configuration এখানে বসবে
const firebaseConfig = {
  apiKey: "AIzaSyAc4QxxNWm89xUWGSWPbTn14R5LotOWQ8Q",
    authDomain: "live-login-simulator.firebaseapp.com",
    databaseURL: "https://live-login-simulator-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "live-login-simulator",
    storageBucket: "live-login-simulator.firebasestorage.app",
    messagingSenderId: "708631400482",
    appId: "1:708631400482:web:f8589cacecea919b663a7b",
    measurementId: "G-JEGCQEDES8"
  };

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);

const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const passwordField = document.getElementById("password");
  const passwordProvided = passwordField.value.length > 0;

  if (!username || !passwordProvided) {
    message.textContent = "দুটি ঘর পূরণ করো।";
    return;
  }

  passwordField.value = "";

  try {
    const userCredential = await signInAnonymously(auth);

    const newEvent = push(ref(db, "demoEvents"));

    await set(newEvent, {
      username: username,
      passwordProvided: true,
      timestamp: Date.now()
    });

    message.textContent = "Demo event সফলভাবে পাঠানো হয়েছে!";
    form.reset();

  } catch (error) {
    message.textContent = "সংযোগে সমস্যা হয়েছে। আবার চেষ্টা করো।";
    console.error("Demo connection error:", error.message);
  }
});
