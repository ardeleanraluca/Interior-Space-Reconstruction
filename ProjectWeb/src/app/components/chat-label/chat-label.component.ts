import {Component, EventEmitter, Input, Output} from '@angular/core';
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-chat-label',
  standalone: true,
  imports: [
    NgIf
  ],
  templateUrl: './chat-label.component.html',
  styleUrl: './chat-label.component.css'
})
export class ChatLabelComponent {
  @Input() shouldDisplay: boolean;
  @Output() shouldDisplayChatEvent = new EventEmitter<boolean>();

  sendShouldDisplayChat(value: boolean) {
    this.shouldDisplayChatEvent.emit(value);
  }
}
