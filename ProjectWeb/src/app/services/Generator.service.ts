import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpResponse} from '@angular/common/http';
import {Observable} from 'rxjs';
import {InpaintingModel} from "../models/InpaintingModel";
import {GeneratorMessage} from "../models/GeneratorMessage";

const GENERATOR_API = 'https://ferret-genuine-fully.ngrok-free.app';
const GENERATOR_API_new = 'https://subtly-assuring-gobbler.ngrok-free.app';

const httpOptions = {
  headers: new HttpHeaders({'Content-Type': 'application/json'})
};

@Injectable({
  providedIn: 'root',
})
export class GeneratorService {
  constructor(private http: HttpClient) {
  }

  public inpaintWithText(textInpaintModel: InpaintingModel): Observable<any> {
    return this.http.post(
      GENERATOR_API + '/textInpaintBackground',
      textInpaintModel
    );
  }

  public inpaintWithImage(imageInpaintModel: InpaintingModel): Observable<any> {
    return this.http.post(
      GENERATOR_API_new + '/imageInpaintBackground',
      imageInpaintModel
    );
  }

  public generate_images(generatorInput: GeneratorMessage): Observable<any> {
    return this.http.post(
      GENERATOR_API + '/generate',
      generatorInput
    );
  }
}
