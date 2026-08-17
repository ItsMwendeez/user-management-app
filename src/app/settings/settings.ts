import { Component, OnInit,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, Admin } from '../services/auth';
import { MatIconModule } from '@angular/material/icon';
import{FormsModule} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {ThemeService} from '../services/theme';

@Component({
  selector: 'app-settings',
  standalone: true,

  // Modules used by the settings page
  imports: [
    CommonModule,
    MatIconModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule
  ],

  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings implements OnInit {
  themeService = inject(ThemeService);

  // Stores the logged-in administrator
  currentAdmin: Admin | null = null;

  // Controls the selected settings section
  activeSection = 'profile';
  // Controls whether the profile is being edited
  isEditingProfile = false;

  /* Password fields */

currentPassword = '';
newPassword = '';
confirmPassword = '';

showCurrentPassword = false;
showNewPassword = false;
showConfirmPassword = false;

  // Available profile avatars
  avatars = [
    'assets/images/default.avatar.jpg',
    'assets/images/avatar1.jpg',
    'assets/images/avatar2.jpg'
  ];

  constructor(
    private authService: AuthService
  ) {
  }

  // Gets admin details when page loads
  ngOnInit(): void {

    this.currentAdmin =
      this.authService.getCurrentAdmin();

  }

  // Switch between settings sections
  selectSection(section: string): void {

    this.activeSection = section;

  }
  // Toggles between light and dark mode
toggleTheme(): void {
  this.themeService.toggletheme();
}
  // Opens the profile editing mode
editProfile(): void {

  this.isEditingProfile = true;

}
// Cancels profile editing
cancelEdit(): void {
  this.isEditingProfile = false;



  // Reload the original admin information
  this.currentAdmin = this.authService.getCurrentAdmin();
}
// Saves the edited profile information
saveProfile(): void {
  if (this.currentAdmin) {

    // Get the existing admin from localStorage
    const admin = JSON.parse(localStorage.getItem('currentAdmin') || 'null');

    if (admin) {
      // Update the changed information
      admin.username = this.currentAdmin.username;
      admin.email = this.currentAdmin.email;
      admin.avatar = this.currentAdmin.avatar;

      // Save the updated admin back to localStorage
      localStorage.setItem('currentAdmin', JSON.stringify(admin));

      // Update the local profile
      this.currentAdmin = admin;
    }

    // Exit edit mode
    this.isEditingProfile = false;
  }
}
/* Changes the administrator password */

changePassword(): void {

  const admin = this.currentAdmin;

  if (!admin) {
    alert('Administrator account not found.');
    return;
  }

  if (this.currentPassword !== admin.password) {
    alert('Current password is incorrect.');
    return;
  }

  if (this.newPassword !== this.confirmPassword) {
    alert('New passwords do not match.');
    return;
  }

  if (this.newPassword.length < 6) {
    alert('Password must be at least 6 characters.');
    return;
  }

  const admins: Admin[] = JSON.parse(
    localStorage.getItem('admins') || '[]'
  );

  const index = admins.findIndex(
    a => a.id === admin.id
  );

  if (index === -1) {
    alert('Administrator account not found.');
    return;
  }

  admins[index].password = this.newPassword;

  localStorage.setItem(
    'admins',
    JSON.stringify(admins)
  );

  const updatedAdmin = {
    ...admin,
    password: this.newPassword
  };

  localStorage.setItem(
    'currentAdmin',
    JSON.stringify(updatedAdmin)
  );

  this.currentAdmin = updatedAdmin;

  alert('Password changed successfully.');

  this.currentPassword = '';
  this.newPassword = '';
  this.confirmPassword = '';

  this.showCurrentPassword = false;
  this.showNewPassword = false;
  this.showConfirmPassword = false;
}

  // Changes the user's avatar
// Changes the user's avatar
changeAvatar(avatar: string): void {

  // Update the avatar through AuthService
  this.authService.updateAvatar(avatar);

  // Update the local profile immediately
  if (this.currentAdmin) {
    this.currentAdmin.avatar = avatar;
  }

}
logout(): void {

  const confirmLogout = confirm('Are you sure you want to logout?');

  if (confirmLogout) {
    this.authService.logout();
  }

}

}
