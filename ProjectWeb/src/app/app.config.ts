import {ApplicationConfig, importProvidersFrom} from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';
import {provideAnimationsAsync} from '@angular/platform-browser/animations/async';
import {InpaintingsService} from "./services/Inpaintings.service";
import {HttpClientModule} from "@angular/common/http";
import {GeneratorService} from "./services/Generator.service";
import {JwtService} from "./services/jwt.service";
import {CookieService} from "ngx-cookie-service";
import {NotificationService} from "./services/notification.service";

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes),
    provideAnimationsAsync(),
    provideAnimationsAsync(),
    NotificationService,
    CookieService,
    JwtService,
    importProvidersFrom(HttpClientModule),
    InpaintingsService, GeneratorService]
};
