import {AbstractControl} from "@angular/forms";

export const passwordValidator = (control: AbstractControl): null | { nomatch: boolean } => {
  const password = control.get('password');
  const repeatPassword = control.get('repeatPassword');

  if (password == null || repeatPassword == null) {
    return null;
  }

  if (password.value == repeatPassword.value)
    return null;

  repeatPassword.setErrors({nomatch: true});
  return {nomatch: true};
};
