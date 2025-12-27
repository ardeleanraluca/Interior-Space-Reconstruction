import {Injectable, OnInit} from '@angular/core';
import {
  CanActivate,
  Router,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  NavigationEnd,
  NavigationStart, RoutesRecognized
} from '@angular/router';
import {filter, pairwise} from "rxjs";
import {RouterExtService} from "../services/RouterExtService.service";
import {JwtService} from "../services/jwt.service";
import {User} from "../models/User";

@Injectable({
  providedIn: 'root'
})
export class AccessInpaintingPage implements CanActivate {
  constructor(private router: Router,
              private jwtService: JwtService) {
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const user: User | null = this.jwtService.getUserFromCookie()
    const isLogged = user != null && user.role != null;
    if (!isLogged) {
      this.router.navigate(['/login']);
      return false;
    }

    const previousUrl = this.router.url;

    const allowed = previousUrl === '/start-inpainting' || previousUrl === '/generator';

    if (allowed) {
      return true;
    } else {
      this.router.navigate(['/start-inpainting']);
      return false;
    }
  }
}
