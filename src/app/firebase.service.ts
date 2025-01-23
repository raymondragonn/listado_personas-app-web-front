import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

@Injectable()
export class FirebaseService {
  private firebaseConfig = {
    apiKey: "AIzaSyCffRn1xco12aVKgzjOtPEWR0wGuayH8xk",
    authDomain: "listado-personas-1c483.firebaseapp.com",
    databaseURL: "https://listado-personas-1c483-default-rtdb.firebaseio.com",
    projectId: "listado-personas-1c483",
    storageBucket: "listado-personas-1c483.firebasestorage.app",
    messagingSenderId: "654846848984",
    appId: "1:654846848984:web:f849db6e29d76f72e58cad"
  };

  public auth: Auth;
  public db: Firestore;

  constructor() {
    const app = initializeApp(this.firebaseConfig);
    this.auth = getAuth(app);
    this.db = getFirestore(app);
  }
}
