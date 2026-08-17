import { Component, signal } from '@angular/core';
import{RouterOutlet} from '@angular/router';
import { Home } from './home/home';
import { Navbar } from './navbar/navbar';
import { RegisterUser } from './register-user/register-user';
import { UsersPage } from './users-page/users-page';
import { Settings } from './settings/settings';
import { Sidebar } from './sidebar/sidebar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    Navbar,  
    Sidebar,
    RouterOutlet,
    MatSidenavModule,
    MatListModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('user-management-app');


isSidebarOpen = false;
toggleSidebar(): void {
  this.isSidebarOpen = !this.isSidebarOpen;

  console.log('Sidebar state:', this.isSidebarOpen);
}
}