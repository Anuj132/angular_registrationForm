import { Component, OnInit } from '@angular/core';
import { TeamAuthService } from '../teamService/team-service';
import { Regiseter } from '../model/Register';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  teamData!: Regiseter | null;

  constructor(private teamAuthService: TeamAuthService, private router: Router) { }

  ngOnInit(): void {
    this.teamAuthService.getLoggedInTeam().subscribe(res => {
      this.teamData = res;
    });
  }

  update() {
    this.router.navigate(['/update'])
  }

  deleteTeam() {
    if (this.teamData && this.teamData.id !== undefined) {
      this.teamAuthService.deleteById(this.teamData.id).subscribe(() => {
        this.teamAuthService.logout();
        this.router.navigate(['/login']);
        // redirect to register or login
      });
    }
  }

  logout() {
    this.teamAuthService.logout();
    this.router.navigate(['/login']);
  }

}
