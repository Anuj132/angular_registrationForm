import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('formApplication');
  constructor(private router: Router){}

  ngOnInit() {
    this.router.navigate(['/home']);
  }
}
