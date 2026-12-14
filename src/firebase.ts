import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getFirestore } from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: 'AIzaSyD-f0HJdD58IFUh18Puh8zIkT6xIjP9CAQ',
  authDomain: 'petualangan-kata-c814e.firebaseapp.com',
  databaseURL: 'https://petualangan-kata-c814e-default-rtdb.firebaseio.com',
  projectId: 'petualangan-kata-c814e',
  storageBucket: 'petualangan-kata-c814e.firebasestorage.app',
  messagingSenderId: '713821088461',
  appId: '1:713821088461:web:c6eb8e1f217979ff655784',
  measurementId: 'G-FM72HN8CJX',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);
export const googleProvider = new GoogleAuthProvider();

if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        getAnalytics(app);
      }
    })
    .catch(() => {
      // Ignore analytics failures in restricted environments
    });
}
