import { signInWithPopup } from "firebase/auth";
import { auth, githubProvider } from "../firebase";

export const signInWithGitHub = async () => {
    try {
        const result = await signInWithPopup(auth, githubProvider);
        console.log("GitHub User:", result.user);
    } catch (error) {
        console.error("GitHub Sign-In Error:", error.message);
    }
};
