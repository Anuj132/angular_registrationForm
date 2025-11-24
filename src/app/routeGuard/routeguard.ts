import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, RouterStateSnapshot } from '@angular/router';
import { TeamAuthService } from '../teamService/team-service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Routeguard implements CanActivate {

  constructor(private teamAuthService: TeamAuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.teamAuthService.isAuthenticated()) {
      return true; // allow access
    } else {
      this.router.navigate(['/login']); // redirect if not logged in
      return false;
    }
  }
}
