import { FirebaseApp, FirebaseOptions, getApp, getApps, initializeApp } from 'firebase/app';

export function ensureFirebaseApp(config: FirebaseOptions): FirebaseApp {
  if (getApps().length > 0) {
    return getApp();
  }

  return initializeApp(config);
}
