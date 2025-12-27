import {Component, Input} from '@angular/core';
import {NgStyle} from "@angular/common";

@Component({
  selector: 'app-dot-animation',
  standalone: true,
  imports: [
    NgStyle
  ],
  templateUrl: './dot-animation.component.html',
  styleUrl: './dot-animation.component.css'
})
export class DotAnimationComponent {
  @Input() size: number = 10;
  @Input() radius: number = 5;
  @Input() padding: number = 32;
}
