import {Component, OnInit} from '@angular/core';
import {ActivatedRouteSnapshot, NavigationStart, Router, RouterLink, RouterStateSnapshot} from "@angular/router";
import {MatTooltip} from "@angular/material/tooltip";
import {NgClass, NgIf} from "@angular/common";
import {JwtService} from "../../services/jwt.service";
import {User} from "../../models/User";
import {filter} from "rxjs";

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [
    RouterLink,
    MatTooltip,
    NgClass,
    NgIf
  ],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent implements OnInit {
  isLogged = false;
  previousUrl = ''
  currentUrl = ''

  constructor(private router: Router,
              private jwt: JwtService) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationStart))
      .subscribe((event: any) => {
        this.previousUrl = this.currentUrl;
        this.currentUrl = event.url;
      });
  }


  isActive(url: string, url2?: string) {
    return url2 !== undefined ? this.router.url == url || this.router.url == url2 : this.router.url == url;
  }

  isActiveForDesigns(url: string) {
    return (this.isActive(url) || (this.previousUrl == url && this.currentUrl.includes('details')))
  }

  ngOnInit(): void {
    this.updateNavbar();

    this.jwt.cookieChangeEvent.subscribe(() => {
      this.updateNavbar();
    });
  }

  updateNavbar(): void {
    const user = this.jwt.getUserFromCookie()
    if (user != null)
      this.isLogged = true;
    else
      this.isLogged = false;
  }

  onLogOut() {
    this.jwt.deleteCookie();
  }

}
