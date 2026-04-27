import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyABh7xWRtcSlyyNz_YsGXRSiOQu_hkE6-8",
    authDomain: "https://www.google.com/search?q=truemark-ai-ff744.firebaseapp.com",
    projectId: "truemark-ai-ff744",
    storageBucket: "truemark-ai-ff744.firebasestorage.app",
    messagingSenderId: "92267767604",
    appId: "1:92267767604:web:62477800471559f3032761"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;