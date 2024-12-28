import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyBDxoyTN1UhCxZU7mUq80hWZA9RQ0hBujQ",
    authDomain: "velocitycco.firebaseapp.com",
    projectId: "velocitycco",
    storageBucket: "velocitycco.firebasestorage.app",
    messagingSenderId: "818038488141",
    appId: "1:818038488141:web:f25c122e1a6a3394c57004",
    measurementId: "G-FVYMH2YZ38"
};

const app = initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

// Export for anonymous sign-in
export const signInAnonymously = () => signInAnonymously(auth);
