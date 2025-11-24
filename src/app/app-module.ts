import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FormComponent } from './form-component/form-component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { HomeComponent } from './home-component/home-component';
import { Fottercomponent } from './fottercomponent/fottercomponent';
import { Team } from './team/team';
import { FormPipePipe } from './form-component/form-pipe-pipe';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Update } from './update/update';

@NgModule({
  declarations: [
    App,
    FormComponent,
    HomeComponent,
    Fottercomponent,
    Team,
    FormPipePipe,
    Login,
    Dashboard,
    Update
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
