import {Injectable} from '@angular/core';
import {CanActivate, Router} from '@angular/router';
import {User} from "../models/User";
import {JwtService} from "../services/jwt.service";

@Injectable({
  providedIn: 'root'
})
export class IsLogged implements CanActivate {

  constructor(private router: Router,
              private jwtService: JwtService) {
  }

  canActivate(): boolean {
    const user: User | null = this.jwtService.getUserFromCookie()
    const isLogged = user != null && user.role != null;
    if (!isLogged) {
      this.router.navigate(['/login']);
      return false;
    }
    return true;
  }
}
