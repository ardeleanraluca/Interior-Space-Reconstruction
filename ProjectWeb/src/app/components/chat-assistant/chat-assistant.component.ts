import {Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {MatFormField, MatSuffix} from "@angular/material/form-field";
import {MatIcon} from "@angular/material/icon";
import {MatInput} from "@angular/material/input";
import {NgClass, NgForOf, NgIf} from "@angular/common";
import {MatTooltip} from "@angular/material/tooltip";
import {MatButton} from "@angular/material/button";
import {CdkTextareaAutosize} from "@angular/cdk/text-field";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {GptService} from "../../services/Gpt.service";
import {GptMessage} from "../../models/GptMessage";
import {DotAnimationComponent} from "../dot-animation/dot-animation.component";
import {GptMessagesService} from "../../services/gptMessages.service";

@Component({
  selector: 'app-chat-assistant',
  standalone: true,
  imports: [
    MatFormField,
    MatIcon,
    MatInput,
    MatSuffix,
    NgIf,
    MatTooltip,
    MatButton,
    CdkTextareaAutosize,
    ReactiveFormsModule,
    FormsModule,
    NgForOf,
    NgClass,
    DotAnimationComponent
  ],
  templateUrl: './chat-assistant.component.html',
  styleUrl: './chat-assistant.component.css'
})
export class ChatAssistantComponent implements OnInit {
  @Input() showChat: boolean;
  @Output() shouldDisplayChatEvent = new EventEmitter<boolean>();

  message: string;
  messages: GptMessage[] = [];
  isLoading: boolean = false;
  @ViewChild('gptMessagesContainer') containerRef: ElementRef;

  constructor(private gptService: GptService,
              private gptStorage: GptMessagesService) {
  }

  ngOnInit(): void {

    this.gptStorage.messages$.subscribe(
      messages => {
        this.messages = messages;

        if (this.messages == undefined || this.messages.length == 0)
          return;

        if (this.messages[this.messages.length - 1].message == '') {
          this.isLoading = true;
        } else {
          this.isLoading = false;
        }
      }
    );

    setTimeout(() => {
      this.containerRef.nativeElement.scrollTop = this.containerRef.nativeElement.scrollHeight;
    }, 1)

  }

  newConversation() {
    this.isLoading = true;
    this.gptService.new_conversation().pipe().subscribe(res => {
      this.isLoading = false;
      this.gptStorage.clean();
    })
  }

  shouldDisplayChat(value: boolean) {
    this.shouldDisplayChatEvent.emit(value);
  }

  sendMessage(event: any) {
    if (this.message.trim() == '')
      return;


    this.isLoading = true;

    const msg = this.message;
    event.preventDefault();
    this.gptStorage.addMessage({
      message: this.message,
      isGpt: false
    })
    this.message = ''

    this.gptStorage.addMessage({
      message: '',
      isGpt: true
    })

    setTimeout(() => {
      this.containerRef.nativeElement.scrollTop = this.containerRef.nativeElement.scrollHeight;
    }, 1)

    this.gptService.sendMessageToGpt(msg).pipe().subscribe(responseGpt => {
      this.isLoading = false;
      this.gptStorage.removeLast();

      this.gptStorage.addMessage({
        message: responseGpt['response'],
        isGpt: true
      })

      setTimeout(() => {
        this.containerRef.nativeElement.scrollTop = this.containerRef.nativeElement.scrollHeight;
      }, 1)
    })

  }
}
