import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  constructor(
    private authService: AuthService,
    private router:Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  isLoginMode = true;

  // Stores the form values
  loginData = {
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  switchMode(): void {
    this.isLoginMode = !this.isLoginMode;
  }

hidePassword = true;
hideConfirmPassword = true;
ngOnInit(): void {

  this.route.queryParams.subscribe(params => {

    if (params['mode'] === 'signup') {

      this.isLoginMode = false;

    }

  });

}

submit(): void {

  if (this.isLoginMode) {

    const result = this.authService.login(
      this.loginData.username,
      this.loginData.password
    );

    this.snackBar.open(
      result.message,
      '',
      {
        duration: 4000
      }
    );

    if (result.success) {

      this.router.navigate(['/']);

    }

  } else {

    const result = this.authService.register({

      id: 0,
      username: this.loginData.username,
      email: this.loginData.email,
      password: this.loginData.password,
      avatar: ''

    });

    this.snackBar.open(
      result.message,
      '',
      {
        duration: 4000
      }
    );

    if (result.success) {

      this.authService.login(
        this.loginData.username,
        this.loginData.password
      );

      this.router.navigate(['/']);

    }

  }

}

}

