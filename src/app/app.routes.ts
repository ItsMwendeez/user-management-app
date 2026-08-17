import { Routes } from '@angular/router';
import { Home } from './home/home';
import { RegisterUser } from './register-user/register-user';
import { UsersPage } from './users-page/users-page';
import { Settings } from './settings/settings';
import { Login } from './login/login';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'register-user',
    component: RegisterUser
  },
  {
    path: 'users',
    component: UsersPage
  },
  {
    path:'settings',
    component: Settings
  },
  {
    path:'login',
    component: Login
  }
];

