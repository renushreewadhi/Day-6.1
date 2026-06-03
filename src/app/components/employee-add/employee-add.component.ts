import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

import { ReactiveFormsModule }
  from '@angular/forms';

import { CommonModule }
  from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({

  selector: 'app-employee-add',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule
  ],

  templateUrl:
    './employee-add.component.html'
})
export class EmployeeAddComponent {

  employeeForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {

    this.employeeForm = this.fb.group({

      id: ['', Validators.required],

      name: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ]

    });
  }

  saveEmployee() {

    this.employeeService
      .addEmployee(this.employeeForm.value)
      .subscribe(() => {

        this.toastr.success(
          'Employee Added Successfully'
        );

      });
  }
}
