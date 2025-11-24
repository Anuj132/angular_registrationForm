import { Component, OnInit } from '@angular/core';
import { FormGroup, Validators, FormBuilder } from '@angular/forms';
import { TeamAuthService } from '../teamService/team-service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  loginForm! : FormGroup;
  errorMessage!: String;
  isLogin: boolean = false;

  constructor(private fb: FormBuilder, private teamAuthService: TeamAuthService, private route: Router){}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      usernameName: ['', Validators.required],
      userPassword: ['', Validators.required]
    })
  }

  login(): any{
    const name = String(this.loginForm.get('usernameName')?.value).trim();
    const pass = String(this.loginForm.get('userPassword')?.value).trim();
    console.log("outside the consiton");
    if(this.loginForm.invalid){
      console.log("invalid filed validation");
      this.errorMessage = "please provide valid user and password!";
      this.isLogin = false;
      return '';
    }
    if(name && pass){
      this.teamAuthService.getUserByName(name,pass).subscribe({
        next: res=>{
          console.log("res: ",res);
          this.isLogin = res;
          if(!res){
            this.errorMessage = "Invalid credentials";
          }else {
            this.route.navigate(['/dashboard']);
            console.log("success login");
          }
        },
        error: err=> {this.errorMessage = "500 Internal Server Error";
          this.isLogin = false;
          console.log("failed login");
        }
      });
      return this.errorMessage;
    } 
  }
}
