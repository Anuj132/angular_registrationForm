import { Component, OnInit } from '@angular/core';
import { Regiseter } from '../model/Register';
import { TeamService } from './team-service';

@Component({
  selector: 'app-team',
  standalone: false,
  templateUrl: './team.html',
  styleUrl: './team.css',
})
export class Team implements OnInit{

  teams! : Regiseter[];
  isGetAllTeam : boolean = false;
  errorMessage!: String;
  constructor(private teamService: TeamService){}

  ngOnInit(): void {
    this.getAllTeams();
  }

  getAllTeams(){
    this.teamService.getAllTeams().subscribe({
      next: res=>{this.teams=res;
        this.isGetAllTeam = true;
      },
      error: err=>{this.errorMessage = String(err);
        console.log("err: ", err);
        this.isGetAllTeam = false;
      }
    })
  }
}
