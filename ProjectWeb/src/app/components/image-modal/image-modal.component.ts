import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {MatTooltip} from "@angular/material/tooltip";

@Component({
  selector: 'app-image-modal',
  standalone: true,
  imports: [
    MatTooltip
  ],
  templateUrl: './image-modal.component.html',
  styleUrl: './image-modal.component.css'
})
export class ImageModalComponent {

  constructor(private dialogRef: MatDialogRef<ImageModalComponent>,
              @Inject(MAT_DIALOG_DATA) public image: string) {
  }

  closeDialog() {
    this.dialogRef.close()
  }

}
