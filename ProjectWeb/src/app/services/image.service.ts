import {Injectable} from '@angular/core';
import {DomSanitizer} from "@angular/platform-browser";

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  imageData: string;
  imageDataStep3: string;
  prompt_imageData: string;

  setImageData(data: string) {
    this.imageData = data;
  }

  getImageData(): string {
    return this.imageData;
  }

  setImageDataStep3(data: string) {
    this.imageDataStep3 = data;
  }

  getImageDataStep3(): string {
    return this.imageDataStep3;
  }

  setPromptImageData(prompt: string) {
    this.prompt_imageData = prompt;
  }

  getPromptImageData() {
    return this.prompt_imageData ?? null
  }

  fromBase64ToFile(base64: string, filename: string = 'image'): File {
    const byteString = atob(base64.split(',')[1]);
    const mimeString = base64.split(',')[0].split(':')[1].split(';')[0];

    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }

    const blob = new Blob([ab], {type: mimeString});
    return new File([blob], filename, {type: mimeString});
  }
}
