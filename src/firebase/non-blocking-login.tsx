'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GithubAuthProvider,
} from 'firebase/auth';

/** Initialise la connexion anonyme (Guest Access). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance);
}

/** Initialise l'inscription par email/mot de passe. */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string): void {
  createUserWithEmailAndPassword(authInstance, email, password);
}

/** Initialise la connexion par email/mot de passe. */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  signInWithEmailAndPassword(authInstance, email, password);
}

/** Initialise la connexion via GitHub. */
export function initiateGithubSignIn(authInstance: Auth): void {
  const provider = new GithubAuthProvider();
  signInWithPopup(authInstance, provider);
}
