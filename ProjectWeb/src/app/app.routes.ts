import {Routes} from '@angular/router';
import {HomeComponent} from "./components/home/home.component";
import {InitImageComponent} from "./components/init-image/init-image.component";
import {GeneratorPageComponent} from "./components/generator-page/generator-page.component";
import {InpaintingStepperComponent} from "./components/inpainting-stepper/inpainting-stepper.component";
import {DesignsComponent} from "./components/designs/designs.component";
import {LoginComponent} from "./components/login/login.component";
import {RegisterComponent} from "./components/register/register.component";
import {DesignDetailsComponent} from "./components/design-details/design-details.component";
import {AccessInpaintingPage} from "./guards/access_inpainting_page";
import {IsLogged} from "./guards/is-logged";

export const routes: Routes = [
  {path: 'home', component: HomeComponent},
  {path: 'login', component: LoginComponent},
  {path: 'register', component: RegisterComponent},
  {path: 'start-inpainting', component: InitImageComponent, canActivate: [IsLogged]},
  {path: 'generator', component: GeneratorPageComponent, canActivate: [IsLogged]},
  {path: 'designs', component: DesignsComponent},
  {path: 'my-designs', component: DesignsComponent, canActivate: [IsLogged]},
  {path: 'inpainting', component: InpaintingStepperComponent, canActivate: [AccessInpaintingPage]},
  {path: 'text-inpainting/details/:id', component: DesignDetailsComponent},
  {path: 'image-inpainting/details/:id', component: DesignDetailsComponent},
  {path: '**', redirectTo: 'home', pathMatch: 'full'},
];
