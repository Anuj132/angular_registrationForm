import { Component, OnInit } from '@angular/core';
import { TeamAuthService } from '../teamService/team-service';
import { Regiseter } from '../model/Register';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-update',
  standalone: false,
  templateUrl: './update.html',
  styleUrl: './update.css',
})
export class Update implements OnInit {

  currentUser!: Regiseter | null;
  updateForm!: FormGroup;
  errorMessage!: String;
  isUpdated: boolean = false;

  constructor(private teamAuthService: TeamAuthService, private fb: FormBuilder, private route: Router) { }

  ngOnInit(): void {
  // initialize with empty controls
  this.updateForm = this.fb.group({
    usernameName: ['', [Validators.required, this.nameValidator]],
    userPassword: ['', [Validators.required, Validators.minLength(5), this.passwordValidator]],
    exampleInputEmail: ['', [Validators.required, Validators.email]],
    exampleInputPin: ['', [Validators.minLength(4), Validators.required]]
  });

  // then load current user and patch values
  this.teamAuthService.getLoggedInTeam().subscribe({
    next: res => {
      this.currentUser = res;
      if (res) {
        this.updateForm.patchValue({
          usernameName: res.name,
          userPassword: res.password,
          exampleInputEmail: res.email,
          exampleInputPin: res.pin
        });
      }
    },
    error: err => this.errorMessage = String(err)
  });
}


  update() {
    if (this.updateForm.invalid) {
      this.errorMessage = "Please provide valid data!";
      return;
    }

    if (this.currentUser && this.currentUser.id !== undefined) {
      const profile: Regiseter = {
        id: this.currentUser.id,
        name: this.updateForm.get('usernameName')?.value.trim(),
        password: this.updateForm.get('userPassword')?.value.trim(),
        email: this.updateForm.get('exampleInputEmail')?.value.trim(),
        pin: Number(this.updateForm.get('exampleInputPin')?.value)
      };

      this.teamAuthService.updateById(this.currentUser.id, profile).subscribe({
        next: res => {
          this.currentUser = res;
          this.isUpdated = true;
          // update service state so dashboard sees fresh data
          this.route.navigate(['/dashboard']);
        },
        error: err => {
          this.errorMessage = String(err);
          this.isUpdated = false;
        }
      });
    }
  }


  nameValidator(c: FormControl) {
    const pattern = /^[A-Z]{1}[a-z]+$/;
    const value = c.value;
    if (!value) {
      // if value is null or empty lets required handle the error
      return null
    }
    return pattern.test(value) ? null : { invalidName: true };
  }

  passwordValidator(c: FormControl) {
    const pattern = /^[A-Za-z][A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]*$/;
    const value = c.value;
    if (!value) {
      return null
    }
    return pattern.test(value) ? null : { invalidPass: true };
  }
}
