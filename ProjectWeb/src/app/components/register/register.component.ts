import {Component, OnInit} from '@angular/core';
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatError, MatFormField, MatLabel, MatPrefix, MatSuffix} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {Router, RouterLink} from "@angular/router";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatIcon, MatIconModule} from "@angular/material/icon";
import {NgIf} from "@angular/common";
import {passwordValidator} from "./password-validator";
import {UserService} from "../../services/user.service";
import {NotificationService} from "../../services/notification.service";
import {UserRole} from "../../helpers/UserRole";
import {User} from "../../models/User";

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    MatButton,
    MatFormField,
    MatInput,
    MatLabel,
    RouterLink,
    ReactiveFormsModule,
    MatIconButton,
    MatIcon,
    NgIf,
    MatError,
    MatIconModule,
    MatPrefix,
    MatSuffix,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {
  signUpForm: FormGroup;
  hidePassword = true;
  hideRepeatPassword = true;

  constructor(private router: Router,
              private userService: UserService,
              private notification: NotificationService) {
  }

  ngOnInit() {
    this.signUpForm = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
      repeatPassword: new FormControl('', Validators.required),
    }, {validators: passwordValidator});
  }

  getErrorMessageName(): string | void {
    if (this.signUpForm.get('name')?.hasError('required')) {
      return 'You must enter a value';
    }
  }

  getErrorMessageEmail(): string | void {
    if (this.signUpForm.get('email')?.hasError('required')) {
      return 'You must enter a value';
    }
  }

  getErrorMessagePassword(): string | void {
    if (this.signUpForm.get('password')?.hasError('required')) {
      return 'You must enter a value';
    }
    return 'You must enter a value';
  }

  getErrorMessageRepeatPassword(): string | void {
    if (this.signUpForm.get('repeatPassword')?.hasError('required')) {
      return 'You must enter a value';
    }
    if (this.signUpForm.get('repeatPassword')?.hasError('nomatch')) {
      if (this.signUpForm.get('repeatPassword')?.value == '')
        return 'You must enter a value';

      return 'Passwords do not match';
    }
  }

  onSubmit(): void {
    const signUpData = this.signUpForm.value;
    const user: User = {
      name: signUpData.name,
      email: signUpData.email,
      password: signUpData.password,
      role: UserRole.CLIENT,
    };

    this.userService.register(user).pipe().subscribe(response => {
      this.notification.showPopupMessage("The account was created successfully", "OK");
      setTimeout(() => {
        this.notification.closePopupMessage();
        this.router.navigate(['/login'])
      }, 1500);
    }, error => {
      this.notification.showPopupMessage(error.error.error, "OK");
    })
  }
}
