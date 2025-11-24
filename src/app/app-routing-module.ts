import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { FormComponent } from './form-component/form-component';
import { Team } from './team/team';
import { Routeguard } from './routeGuard/routeguard';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { Update } from './update/update';

const routes: Routes = [
  {path: 'home', component: HomeComponent},
  {path: 'register', component: FormComponent},
  {path: 'login', component: Login},
  {path: 'dashboard', component: Dashboard, canActivate: [Routeguard]},
  {path: 'update', component: Update, canActivate: [Routeguard]},
  {path: 'team', component: Team}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
