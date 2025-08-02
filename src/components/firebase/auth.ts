import { createUserWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, updatePassword } from "firebase/auth";
import {auth} from "./firebase";

export const doCreateUserWithEmailAndPassword = async (email: string, password: string) => {

  return createUserWithEmailAndPassword(auth, email, password);
}

export const doSignInWithEmailAndPassword = async (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
}

export const doSignOut = async () => {
  return auth.signOut();
}

// export const doPasswordReset = async (email: string) => {
//   return sendPasswordResetEmail(auth, email);
// }

// export const doPasswordChange = async (password: string) => {
//     if (!auth.currentUser) {
//         throw new Error("No authenticated user found.");
//     }
//     return updatePassword(auth.currentUser, password);
// }

// export const doSendEmailVerification = async () => {
//     if (!auth.currentUser) {
//         throw new Error("No authenticated user found.");
//     }
//     return sendEmailVerification(auth.currentUser, {
//         url: `${window.location.origin}/`,
//     });
// }