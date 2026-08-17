import { Component,OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService, User } from '../services/user.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
@Component({
  selector: 'app-register-user',
  standalone: true,
  imports: [
    MatIconModule,  
    FormsModule,
    MatSnackBarModule  //displays notifications rather than alerts
  ],
  templateUrl: './register-user.html',
  styleUrls: ['./register-user.css'],
})
export class RegisterUser  implements OnInit{
  constructor(
    private router: Router,
    private userService: UserService,
    private snackBar : MatSnackBar

  ){}

  isEditing = false;  //checks if we are editing ,is it updating or registering.
 user: User = {
    id:0,
    username: '',
    email: '',
    phone: '',
    role: ''
  };
 
  ngOnInit() {
  const selectedUser = history.state.user;  //select the user being edited

  if (selectedUser) {
    this.user ={...selectedUser};  // copy the details of user being edited
    this.isEditing = true;
  }
}

saveUser(): void{
  if(
    !this.user.username||
    !this.user.email ||
    !this.user.phone ||
    !this.user.role
  ) {
    this,this.snackBar.open(
      'Please fill in all the details ',
      'Dismiss',
    {
      duration:3000
    }

    );
    return
  }
  if (this.isEditing){
    this.userService.updateUser(this.user);
    this.snackBar.open(
      'User updated Succesfully!',
      'Dismiss',{
        duration:3000
      }
    );
    this.router.navigate(['/users'])

  } else{
    this.userService.addUser(this.user);
    this.snackBar.open(
      'User registered successfully!',
      'Dismiss',{
        duration:3000
      }
    );
    this.user={
      id:0,
      username:'',
      email:'',
      phone:'',
      role:''
    };

  }
 

}
}
