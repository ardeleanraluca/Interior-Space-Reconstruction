import {Injectable} from "@angular/core";
import {MatSnackBar} from "@angular/material/snack-bar";

@Injectable()
export class NotificationService {
  constructor(private snackBar: MatSnackBar) {
  }

  public showPopupMessage(message: string, confirmText: string | undefined) {
    this.snackBar.open(message, confirmText, {
      panelClass: 'snack-bar'
    });
  }

  public closePopupMessage() {
    this.snackBar.dismiss();
  }
}
