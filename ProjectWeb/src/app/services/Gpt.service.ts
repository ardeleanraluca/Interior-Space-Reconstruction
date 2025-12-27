import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpResponse} from '@angular/common/http';
import {Observable} from 'rxjs';
import {InpaintingModel} from "../models/InpaintingModel";
import {GeneratorMessage} from "../models/GeneratorMessage";

const LOCAL_API = 'http://localhost:5000';

const httpOptions = {
  headers: new HttpHeaders({'Content-Type': 'application/json'})
};

@Injectable({
  providedIn: 'root',
})
export class GptService {
  constructor(private http: HttpClient) {
  }

  public sendMessageToGpt(message: string): Observable<any> {
    return this.http.post(
      LOCAL_API + '/gpt-assistant/',
      {message: message}
    );
  }

  public new_conversation(): Observable<any> {
    return this.http.post(
      LOCAL_API + '/gpt-assistant/new-conversation',
      {message: ''}
    );
  }

}
