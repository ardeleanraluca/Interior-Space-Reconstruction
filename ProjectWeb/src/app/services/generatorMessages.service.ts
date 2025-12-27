import {Injectable} from '@angular/core';
import {GeneratorMessage} from "../models/GeneratorMessage";
import {BehaviorSubject, Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class GeneratorMessagesService {
  private messagesSubject: BehaviorSubject<GeneratorMessage[]> = new BehaviorSubject<GeneratorMessage[]>([]);
  messages$: Observable<GeneratorMessage[]> = this.messagesSubject.asObservable();

  setMessages(messages: GeneratorMessage[]) {
    this.messagesSubject.next(messages);
  }

  getMessages(): GeneratorMessage[] {
    return this.messagesSubject.getValue();
  }

  removeLast() {
    const currentMessages = this.messagesSubject.getValue();
    currentMessages.pop();
    this.messagesSubject.next([...currentMessages]);
  }

  addMessage(message: GeneratorMessage) {
    const currentMessages = this.messagesSubject.getValue();
    currentMessages.push(message);
    this.messagesSubject.next([...currentMessages]);
  }
}
