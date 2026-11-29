import {
  EmailAuthProvider,
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  reauthenticateWithCredential,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { collection, getDocs, writeBatch } from "firebase/firestore";
import { auth, db } from "@/services/firebase";
import type { User } from "firebase/auth";

export function subscribeToAuthChanges(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export function signIn(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password);
}

export function signUp(email: string, password: string) {
  return createUserWithEmailAndPassword(auth, email, password);
}

export function logOut() {
  return signOut(auth);
}

export async function deleteAccount(password: string) {
  const user = auth.currentUser;
  if (!user || !user.email) {
    throw new Error("No signed in user with an email");
  }

  const credential = EmailAuthProvider.credential(user.email, password);
  await reauthenticateWithCredential(user, credential);

  const [days, logs] = await Promise.all([
    getDocs(collection(db, "users", user.uid, "days")),
    getDocs(collection(db, "users", user.uid, "logs")),
  ]);
  const batch = writeBatch(db);
  for (const snapshot of [...days.docs, ...logs.docs]) {
    batch.delete(snapshot.ref);
  }
  await batch.commit();

  await deleteUser(user);
}
