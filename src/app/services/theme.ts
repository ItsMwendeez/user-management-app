import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private isDarkMode = false;

  constructor() {
    // Check the saved theme when the application starts
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
      this.isDarkMode = true;
      document.body.classList.add('dark-theme');
    }
  }

  // Gets the current theme
  getTheme(): boolean {
    return this.isDarkMode;
  }

  // Switches between light and dark mode
  toggletheme(): void {

    this.isDarkMode = !this.isDarkMode;

    if (this.isDarkMode) {

      document.body.classList.add('dark-theme');

      localStorage.setItem('theme', 'dark');

    } else {

      document.body.classList.remove('dark-theme');

      localStorage.setItem('theme', 'light');

    }
  }
}