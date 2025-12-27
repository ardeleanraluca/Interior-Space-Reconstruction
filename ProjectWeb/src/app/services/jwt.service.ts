import {EventEmitter, Injectable} from "@angular/core";
import {CookieService} from "ngx-cookie-service";
import {User} from "../models/User";

@Injectable({
  providedIn: 'root'
})
export class JwtService {
  cookieChangeEvent: EventEmitter<void> = new EventEmitter<void>();

  constructor(private cookieService: CookieService,) {
  }

  private decodeCookieJson(cookieValue: string): User | null {
    try {
      const unescapedJSONString = cookieValue.replace(/\\054/g, ',').replace(/\\/g, '').slice(1, -1);
      return JSON.parse(unescapedJSONString);
    } catch (error) {
      return null;
    }
  }

  getUserFromCookie(): User | null {
    const cookie = this.cookieService.get("app-auth");
    if (cookie) {
      return this.decodeCookieJson(cookie)
    }
    return null;
  }

  deleteCookie() {
    this.cookieService.delete("app-auth")
    this.dispatchCookieChangeEvent()
  }

  dispatchCookieChangeEvent(): void {
    this.cookieChangeEvent.emit();
  }

  startExpirationPolling(name: string, expires: Date): void {
    const expirationDate = new Date(expires);
    const pollInterval = expirationDate.getTime() - Date.now();
    setTimeout(() => {
      this.dispatchCookieChangeEvent()
      location.reload()
    }, pollInterval);
  }
}
