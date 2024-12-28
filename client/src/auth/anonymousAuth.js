import { signInAnonymously } from "firebase/auth";
import { auth } from "../firebase";

export const signInAsGuest = async () => {
    try {
        const result = await signInAnonymously(auth);
        console.log("Anonymous User:", result.user);
    } catch (error) {
        console.error("Anonymous Sign-In Error:", error.message);
    }
};
