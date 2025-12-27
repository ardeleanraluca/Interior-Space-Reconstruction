import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpResponse} from '@angular/common/http';
import {Observable} from 'rxjs';
import {User} from "../models/User";

const AUTH_API = 'http://localhost:5000/auth';
const USER_API = 'http://localhost:5000/user';

const httpOptions = {
  headers: new HttpHeaders({'Content-Type': 'application/json'})
};

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {
  }

  public register(user: User): Observable<any> {
    return this.http.post(
      AUTH_API + '/register',
      user,
      httpOptions
    );
  }

  public login(user: User): Observable<any> {
    return this.http.post(
      AUTH_API + '/login',
      user,
      {withCredentials: true}
    );
  }
}
