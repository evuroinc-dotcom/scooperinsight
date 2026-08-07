/**
 * ScooperInsight ® — Central Firebase Configuration
 * Synchronized with project studio-9843037033-ce692
 * 
 * Technical Mapping:
 * - Domain: scooperleash.com
 * - Auth Relay: noreply@scooperleash.com -> noreply@studio-9843037033-ce692.firebaseapp.com
 */
export const firebaseConfig = {
  apiKey: "AIzaSyCKeVNhC7GZ3xR58kh8By1DL6iZS02Q4o4",
  authDomain: "studio-9843037033-ce692.firebaseapp.com",
  databaseURL: "https://studio-9843037033-ce692-default-rtdb.firebaseio.com",
  projectId: "studio-9843037033-ce692",
  storageBucket: "studio-9843037033-ce692.firebasestorage.app",
  messagingSenderId: "134747133049",
  appId: "1:134747133049:web:7356611e771f7a30f670a8",
  measurementId: "G-CC7R76GJZV"
};

export const isFirebaseConfigured = !!(firebaseConfig.apiKey && firebaseConfig.projectId);
