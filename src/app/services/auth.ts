import { Injectable } from '@angular/core';
import { BehaviorSubject} from 'rxjs';


export interface Admin {

  id: number;

  username: string;

  email: string;

  password: string;

  avatar: string;

}
export interface AuthResponse {

  success: boolean;

  message: string;

}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() {

    // Restore the logged in admin when the app starts
    const admin = this.getCurrentAdmin();

    this.currentAdminSubject.next(admin);

  }

  private currentAdminSubject = new BehaviorSubject<Admin | null>(null);

  currentAdmin$ = this.currentAdminSubject.asObservable();
  
//Registers a new administrator
 
register(admin: Admin): AuthResponse {
  // Get existing admins from Local Storage
  const admins: Admin[] = JSON.parse(
    localStorage.getItem('admins') || '[]'
  );

  // Check if username already exists
  const usernameExists = admins.some(
    a => a.username === admin.username
  );

if (usernameExists) {

    return {

        success: false,

        message: 'Username already exists.'

    };

}

  // Check if email already exists
  const emailExists = admins.some(
    a => a.email === admin.email
  );

if (emailExists) {

    return {

        success: false,

        message: 'Email is already registered.'

    };

}

  // Generate a new ID
  const maxId =
    admins.length > 0
      ? Math.max(...admins.map(a => a.id))
      : 0;

  admin.id = maxId + 1;

  // Give every new admin a default avatar
  admin.avatar = 'assets/images/default.avatar.jpg';

  // Add the admin
  admins.push(admin);

  // Save back to Local Storage
  localStorage.setItem(
    'admins',
    JSON.stringify(admins)
  );

return {

    success: true,

    message: 'Account created successfully.'

};
}
// Logs an administrator into the application
login(username: string, password: string): AuthResponse {

  const admins: Admin[] = JSON.parse(
    localStorage.getItem('admins') || '[]'
  );

  const admin = admins.find(
    a =>
      a.username === username &&
      a.password === password
  );

  if (!admin) {

    return {

      success: false,

      message: 'Invalid username or password.'

    };

  }

  localStorage.setItem(
    'currentAdmin',
    JSON.stringify(admin)
  );

  this.currentAdminSubject.next(admin);

  return {

    success: true,

    message: 'Login successful.'

  };

}


// Returns the currently logged in administrator
getCurrentAdmin(): Admin | null {

  const admin = localStorage.getItem('currentAdmin');

  return admin ? JSON.parse(admin) : null;

}


// Checks whether someone is logged in
isLoggedIn(): boolean {

  return this.getCurrentAdmin() !== null;

}
// Updates the current administrator's avatar
updateAvatar(avatar: string): void {

  const admin = this.getCurrentAdmin();

  // Make sure an administrator is logged in
  if (!admin) {
    return;
  }

  // Update the avatar
  admin.avatar = avatar;

  // Save the updated admin to Local Storage
  localStorage.setItem(
    'currentAdmin',
    JSON.stringify(admin)
  );

  // Notify all components that the admin information changed
  this.currentAdminSubject.next(admin);

}


// Logs the current administrator out
logout(): void {

  localStorage.removeItem('currentAdmin');

  this.currentAdminSubject.next(null);

}
}