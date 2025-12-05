import { Injectable } from '@angular/core';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private auth: firebase.auth.Auth;
  private db: firebase.firestore.Firestore;
  private currentUser: firebase.User | null = null;

  constructor() {
    if (!firebase.apps.length) {
      firebase.initializeApp(environment.firebaseConfig);
    }

    this.auth = firebase.auth();
    this.db = firebase.firestore();

    this.auth.onAuthStateChanged((user: firebase.User | null) => {
      this.currentUser = user;
    });
  }

  getFirestore(): firebase.firestore.Firestore {
    return this.db;
  }

  // 🔹 Registro con nombre opcional
  register(email: string, password: string, name?: string) {
    return this.auth.createUserWithEmailAndPassword(email, password)
      .then(cred => {
        if (name && cred.user) {
          return cred.user.updateProfile({ displayName: name }).then(() => cred);
        }
        return cred;
      });
  }

  login(email: string, password: string) {
    return this.auth.signInWithEmailAndPassword(email, password);
  }

  logout() {
    return this.auth.signOut();
  }

  getUserEmail(): string | null {
    return this.currentUser?.email ?? null;
  }

  // 🔹 Nombre para mostrar en el header
  getUserName(): string | null {
    return this.currentUser?.displayName ?? null;
  }

  isLoggedIn(): boolean {
    return !!this.currentUser;
  }
  
  

}

