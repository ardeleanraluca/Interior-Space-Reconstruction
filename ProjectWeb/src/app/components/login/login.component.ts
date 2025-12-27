import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {Router, RouterLink} from "@angular/router";
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatInput} from "@angular/material/input";
import {MatIcon} from "@angular/material/icon";
import {NgIf} from "@angular/common";
import {UserService} from "../../services/user.service";
import {NotificationService} from "../../services/notification.service";
import {JwtService} from "../../services/jwt.service";
import {User} from "../../models/User";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    MatError,
    MatButton,
    ReactiveFormsModule,
    MatFormField,
    MatInput,
    MatIcon,
    RouterLink,
    NgIf,
    MatIconButton,
    MatLabel
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  logInForm: FormGroup;
  hidePassword = true;

  constructor(private router: Router,
              private userService: UserService,
              private notification: NotificationService,
              private jwt: JwtService) {
  }

  ngOnInit() {
    this.logInForm = new FormGroup({
      email: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
    });
  }

  getErrorMessageEmail(): string | void {
    if (this.logInForm.get('email')?.hasError('required')) {
      return 'You must enter a value';
    }
  }

  getErrorMessagePassword(): string | void {
    if (this.logInForm.get('password')?.hasError('required')) {
      return 'You must enter a value';
    }
  }


  onSubmit(): void {
    const logInData = this.logInForm.value;
    const user: User = {
      email: logInData.email,
      password: logInData.password
    }

    this.userService.login(user).pipe().subscribe(response => {
      this.jwt.dispatchCookieChangeEvent();
      this.jwt.startExpirationPolling("app-auth", response.expires)
      this.router.navigate(['/destinations']);
    }, error => {
      this.notification.showPopupMessage(error.error.error, "OK");
    })

  }

}
