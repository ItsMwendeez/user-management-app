import { Component, Output,EventEmitter, OnInit, ChangeDetectorRef } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, Admin } from '../services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,  
    MatIconModule,
      MatSidenavModule,
      MatListModule,
      RouterModule
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {

  constructor(
    private authService:AuthService,
    private cdr: ChangeDetectorRef
  ){}

  currentAdmin: Admin | null = null;

isLoggedIn = false;
showProfileMenu = false;
ngOnInit(): void {

  this.authService.currentAdmin$.subscribe(admin => {

    this.currentAdmin = admin;

    this.isLoggedIn = admin !== null;

    if (admin === null) {
      this.showProfileMenu = false;
    }

    this.cdr.detectChanges();

  });

}

toggleProfileMenu(): void {

  this.showProfileMenu = !this.showProfileMenu;

}
logout(): void {

  const confirmLogout = confirm(
    'Are you sure you want to logout?'
  );

  if (confirmLogout) {

    this.authService.logout();

    this.showProfileMenu = false;

  }

}

  @Output() menuClicked = new EventEmitter<void>(); //creates an event
 
}
