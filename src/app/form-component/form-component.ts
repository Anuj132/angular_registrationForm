import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms'
import { FormComponentService } from './form-component-service';
import { Regiseter } from '../model/Register';
import { FormPipePipe } from './form-pipe-pipe';

@Component({
  selector: 'app-form',
  standalone: false,
  templateUrl: './form-component.html',
  styleUrl: './form-component.css',
  providers: [FormPipePipe]
})
export class FormComponent implements OnInit {
  registerForm! : FormGroup;
  errorMessage!: string;
  successMessage!: String;
  isRegister: boolean = false;
  registeredIds!: number[];

  constructor(private fb: FormBuilder, private registerUser: FormComponentService, private pipe: FormPipePipe){}
  ngOnInit(): void {
    this.registerForm = this.fb.group({
      exampleInputName: ['', [Validators.required, this.nameValidator]],
      exampleInputPassword: ['',[Validators.required, Validators.minLength(5),this.passwordValidator]],
      exampleInputEmail: ['',[Validators.required, Validators.email]],
      exampleInputPin: ['', [Validators.minLength(4),Validators.required]]
    })
  }

  register(): any{
    if(this.registerForm.invalid){
      this.errorMessage = "please provide valid mandatory field!";
      this.isRegister = false;
      return ''
    }
    const userId = this.pipe.transform();
    const profile: Regiseter =  {
      id: userId,
      name : String(this.registerForm.get('exampleInputName')?.value).trim(),
      password : String(this.registerForm.get('exampleInputPassword')?.value).trim(),
      email : String(this.registerForm.get('exampleInputEmail')?.value).trim(),
      pin : Number(this.registerForm.get('exampleInputPin')?.value),
    }
    this.registerUser.registerProfile(profile).subscribe({
      next: res=>{this.successMessage = `Your profile is register successfully with usernsme: ${res.name}`;
    this.isRegister = true;
  this.registerForm.clearValidators;
this.registerForm.reset();},
      error: err=>{this.errorMessage = String(err);
        this.isRegister = false;
      }
    })
  }

  nameValidator(c: FormControl){
    const pattern= /^[A-Z]{1}[a-z]+$/;
    const value = c.value;
    if(!value){
      // if value is null or empty lets required handle the error
      return null
    }
    return pattern.test(value) ? null : { invalidName: true };
  }

  passwordValidator(c: FormControl){
    const pattern = /^[A-Za-z][A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]*$/;
    const value = c.value;
    if(!value){
      return null
    }
    return pattern.test(value) ? null :{ invalidPass: true};
  }
}
