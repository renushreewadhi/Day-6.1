import { Component } from '@angular/core';

import { CommonModule }
  from '@angular/common';

import { FormsModule }
  from '@angular/forms';

import { HttpClient }
  from '@angular/common/http';

import { Router }
  from '@angular/router';

@Component({

  selector: 'app-login',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl:
    './login.component.html'
})

export class LoginComponent {

  loginData = {

    username: '',

    password: ''
  };

  constructor(

    private http: HttpClient,

    private router: Router

  ) { }

  login() {

    this.http.post(

      'http://localhost:5100/api/Auth/login',

      this.loginData

    )

      .subscribe((res: any) => {

        localStorage.setItem(
          'token',
          res.token
        );

        alert('Login Successful');

        this.router.navigate(['/']);

      });
  }
}
