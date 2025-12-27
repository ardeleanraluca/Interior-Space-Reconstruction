import {Component, EventEmitter, Input, Output} from '@angular/core';
import {MatDialog} from "@angular/material/dialog";
import {ImageModalComponent} from "../image-modal/image-modal.component";
import {NgIf} from "@angular/common";
import {MatTooltip} from "@angular/material/tooltip";

@Component({
  selector: 'app-downloadable-image',
  standalone: true,
  imports: [
    NgIf,
    MatTooltip
  ],
  templateUrl: './downloadable-image.component.html',
  styleUrl: './downloadable-image.component.css'
})
export class DownloadableImageComponent {
  @Input() image: string;
  @Input() secondImage: string | null = null;
  @Input() width: string = '100%';
  @Input() height: string = '100%';
  @Input() borderRadius: string = '20px';
  @Input() downloadIconRight: string = '10px';
  @Input() swapIconRight: string = '70px';
  @Output() changedImage = new EventEmitter<number>();

  imageValue: number = 0;

  constructor(private dialogRef: MatDialog,) {
  }

  downloadImage() {
    const link = document.createElement('a');
    link.href = this.image;
    link.download = "Wallscape_generated_image.jpg";
    link.click();
  }

  exchangeImages() {
    if (this.secondImage == null)
      return;

    let temp = this.image;
    this.image = this.secondImage;
    this.secondImage = temp;
    this.imageValue = (this.imageValue + 1) % 2
    this.changedImage.emit(this.imageValue);
  }

  openImage() {
    const ref = this.dialogRef.open(ImageModalComponent, {
      width: "45vw",
      height: "45vw",
      data: this.image
    });
  }

}
