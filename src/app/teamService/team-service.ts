import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Regiseter } from '../model/Register';
import { map,of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TeamAuthService {
  isAuthenticate: boolean = false;
  currentUser!: Regiseter | null;

  constructor(private http: HttpClient) { }

  updateById(id: number, data: Regiseter): Observable<Regiseter> {
    return this.http.put<Regiseter>(`http://localhost:3000/registerUsers/${id}`, data);
  }

  deleteById(id: number) {
    return this.http.delete(`http://localhost:3000/registerUsers/${id}`);
  }

  getUserByName(name: string, password: string): Observable<boolean> {
    return this.http.get<Regiseter[]>(`http://localhost:3000/registerUsers?name=${name}&password=${password}`).pipe(
      map((users: Regiseter[]) => {
        const user = users.find(u => u.name.toLocaleLowerCase() === name.toLocaleLowerCase() && u.password.toLocaleLowerCase() === password.toLocaleLowerCase());
        if (user) {
          this.isAuthenticate = true;
          this.currentUser = user;
          return true;
        } else {
          this.isAuthenticate = false;
          this.currentUser = null;
          return false; // true if found, false otherwise
        }
      }
      ))
  }

  getUserById(id: number): Observable<Regiseter> {
    return this.http.get<Regiseter>(`http://localhost:3000/registerUsers/${+id}`)
  }

  isAuthenticated(): boolean {
    return this.isAuthenticate;
  }

  // logout
  logout(): void {
    this.isAuthenticate = false;
    this.currentUser = null;
  }

  // get logged-in team data
  getLoggedInTeam(): Observable<Regiseter | null> {
    if (this.isAuthenticate && this.currentUser?.id !== undefined) {
      return this.getUserById(this.currentUser.id).pipe(
        map(res => {
          this.currentUser = res;
          return res;
        })
      );
    }
    return of(this.currentUser);
  }
}
