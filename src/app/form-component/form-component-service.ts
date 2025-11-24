import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Regiseter } from '../model/Register';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class FormComponentService {
  
  constructor(private http: HttpClient){}

  registerProfile(profile: Regiseter): Observable<Regiseter>{
    return this.http.post<Regiseter>("http://localhost:3000/registerUsers",profile);
  }

  getAllIds(): Observable<number[]> {
    return this.http.get<Regiseter[]>("http://localhost:3000/registerUsers").pipe(
      map((users: Regiseter[]) => users.map(user => Number(user.id)))
    );
  }
}
