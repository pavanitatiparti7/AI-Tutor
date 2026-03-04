import { initializeApp } from 'firebase/app';
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyBT2fZp-2NkFekVeTxHoyfAfjvnRQIJJGE',
  authDomain: 'ai-123-14a37.firebaseapp.com',
  projectId: 'ai-123-14a37',
  storageBucket: 'ai-123-14a37.firebasestorage.app',
  messagingSenderId: '584154382164',
  appId: '1:584154382164:web:5306b3a02314dba26092c1',
  measurementId: 'G-K434JK3MCF'
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with persistence
const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence).catch(error => {
  console.error('Failed to set auth persistence:', error);
});

// Initialize Firestore
const db = getFirestore(app);

// Initialize Analytics
const analytics = getAnalytics(app);

export { app, auth, db, analytics };
