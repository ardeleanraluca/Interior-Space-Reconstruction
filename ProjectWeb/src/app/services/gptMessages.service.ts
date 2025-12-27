import {Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";
import {GptMessage} from "../models/GptMessage";

@Injectable({
  providedIn: 'root'
})
export class GptMessagesService {
  private messagesSubject: BehaviorSubject<GptMessage[]> = new BehaviorSubject<GptMessage[]>([]);
  messages$: Observable<GptMessage[]> = this.messagesSubject.asObservable();

  setMessages(messages: GptMessage[]) {
    this.messagesSubject.next(messages);
  }

  getMessages(): GptMessage[] {
    return this.messagesSubject.getValue();
  }

  removeLast() {
    const currentMessages = this.messagesSubject.getValue();
    currentMessages.pop();
    this.messagesSubject.next([...currentMessages]);
  }

  addMessage(message: GptMessage) {
    const currentMessages = this.messagesSubject.getValue();
    currentMessages.push(message);
    this.messagesSubject.next([...currentMessages]);
  }

  clean() {
    let currentMessages = this.messagesSubject.getValue();
    currentMessages = []
    this.messagesSubject.next([...currentMessages]);
  }
}
