import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getDatabase, ref, onValue, set } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA_D9WM-fgqdreMZXHNVOufZol9SnrrDCc",
  authDomain: "form-3abcd.firebaseapp.com",
  databaseURL: "https://form-3abcd-default-rtdb.firebaseio.com",
  projectId: "form-3abcd",
  storageBucket: "form-3abcd.appspot.com", // ✅ fixed URL
  messagingSenderId: "415398407771",
  appId: "1:415398407771:web:3f83520fc5fef79ecb197e",
  measurementId: "G-XDGRVSSZ9G",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Database reference
const counterRef = ref(db, "counter");

// ✅ Add sound file
const clickSound = new Audio("https://www.fesliyanstudios.com/play-mp3/387");
clickSound.volume = 0.5; // volume (optional)

function playClickSound() {
  clickSound.currentTime = 0; // reset to start
  clickSound.play();
}

// Update counter in Firebase
function updateCounter(value) {
  set(counterRef, value);
}

// Increment button
document.getElementById("incrementBtn").addEventListener("click", function () {
  let count = Number(document.getElementById("counter").innerText);
  playClickSound(); // ✅ play sound on click
  updateCounter(count + 1);
});

// Decrement button
document.getElementById("decrementBtn").addEventListener("click", function () {
  let count = Number(document.getElementById("counter").innerText);
  playClickSound(); // ✅ play sound on click
  updateCounter(count - 1);
});

// Update counter in real-time
onValue(counterRef, function (snapshot) {
  document.getElementById("counter").innerText = snapshot.val() ?? 0;
});
