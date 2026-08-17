import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})

export class Home implements OnInit {
 constructor(
  private router: Router,
  private authService: AuthService
) {}

  // Array containing the slideshow images
  images = [
    'assets/images/slide1.jpg',
    'assets/images/slide2.jpg',
    'assets/images/slide3.jpg',
    'assets/images/slide4.jpg',
  ];

  currentImage = signal(0);
  isLoggedIn = false;
 

  changeImage(){
    if (this.currentImage() < this.images.length - 1) {
      this.currentImage.set(this.currentImage() + 1);
    } else {
      this.currentImage.set(0);
    }

  }

  goToSlide(index: number): void {
  this.currentImage.set(index);
}


ngOnInit() {

  this.isLoggedIn = this.authService.isLoggedIn();

  setInterval(() => {
    this.changeImage();
  }, 6000);

}

  goToRegisterUser():void{
    this.router.navigate(['/register-user'])
  }
  goToLogin(): void {
  this.router.navigate(['/login']);
}
goToCreateAccount(): void {
  this.router.navigate(
    ['/login'],
    {
      queryParams: {
        mode: 'signup'
      }
    }
  );
}
}