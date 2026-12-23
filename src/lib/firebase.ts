const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const isGoogleEnabled = Boolean(config.apiKey && config.authDomain && config.projectId && config.appId);

export async function getGoogleIdToken() {
  const { getApps, initializeApp } = await import("firebase/app");
  const { getAuth, GoogleAuthProvider, signInWithPopup, signOut } = await import("firebase/auth");

  const app = getApps()[0] ?? initializeApp(config);
  const auth = getAuth(app);
  const result = await signInWithPopup(auth, new GoogleAuthProvider());
  const idToken = await result.user.getIdToken();
  await signOut(auth);
  return idToken;
}
