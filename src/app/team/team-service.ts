import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Regiseter } from '../model/Register';

@Injectable({
  providedIn: 'root',
})
export class TeamService {
  
  constructor(private http: HttpClient){}

  getAllTeams(): Observable<Regiseter[]>{
    return this.http.get<Regiseter[]>("http://localhost:3000/registerUsers");
  }
}
