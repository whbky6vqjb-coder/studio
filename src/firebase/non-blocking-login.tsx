
'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GithubAuthProvider,
  GoogleAuthProvider,
  UserCredential,
} from 'firebase/auth';

/** Initialise la connexion anonyme (Guest Access). */
export async function initiateAnonymousSignIn(authInstance: Auth): Promise<UserCredential> {
  return signInAnonymously(authInstance);
}

/** Initialise l'inscription par email/mot de passe. */
export async function initiateEmailSignUp(authInstance: Auth, email: string, password: string): Promise<UserCredential> {
  return createUserWithEmailAndPassword(authInstance, email, password);
}

/** Initialise la connexion par email/mot de passe. */
export async function initiateEmailSignIn(authInstance: Auth, email: string, password: string): Promise<UserCredential> {
  return signInWithEmailAndPassword(authInstance, email, password);
}

/** Initialise la connexion via GitHub. */
export async function initiateGithubSignIn(authInstance: Auth): Promise<UserCredential> {
  const provider = new GithubAuthProvider();
  return signInWithPopup(authInstance, provider);
}

/** Initialise la connexion via Google. */
export async function initiateGoogleSignIn(authInstance: Auth): Promise<UserCredential> {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(authInstance, provider);
}
