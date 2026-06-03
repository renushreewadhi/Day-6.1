
import { FormsModule }
  from '@angular/forms';

import { NgxPaginationModule }
  from 'ngx-pagination';

import { CommonModule }
  from '@angular/common';

import { Component, OnInit } from '@angular/core';

import { EmployeeService }
  from 'src/app/services/employee.service';

import * as XLSX from 'xlsx';

import * as FileSaver
  from 'file-saver';

@Component({

  selector: 'app-employee-list',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule
  ],

  templateUrl:
    './employee-list.component.html'
})

export class EmployeeListComponent
  implements OnInit {

  employees: any[] = [];

  filteredEmployees: any[] = [];

  searchText: string = '';

  p: number = 1;

  constructor(
    private employeeService:
      EmployeeService
  ) { }

  ngOnInit(): void {

    this.getEmployees();

  }

  getEmployees() {

    this.employeeService
      .getEmployees()
      .subscribe((res: any) => {

        this.employees = res;

        this.filteredEmployees = res;

      });
  }

  deleteEmployee(id: number) {

    this.employeeService
      .deleteEmployee(id)
      .subscribe(() => {

        alert('Employee Deleted');

        this.getEmployees();

      });
  }

  searchEmployee() {

    this.filteredEmployees =
      this.employees.filter(x =>

        x.name.toLowerCase()
          .includes(
            this.searchText.toLowerCase()
          )

      );
  }

  editEmployee(emp: any) {

    emp.name = "Updated Name";

    alert('Employee Updated');

  }

  exportToExcel(): void {

    const worksheet:
      XLSX.WorkSheet =

      XLSX.utils.json_to_sheet(
        this.filteredEmployees
      );

    const workbook:
      XLSX.WorkBook = {

      Sheets: {
        data: worksheet
      },

      SheetNames: ['data']
    };

    const excelBuffer: any =

      XLSX.write(workbook, {

        bookType: 'xlsx',

        type: 'array'
      });

    this.saveExcelFile(
      excelBuffer,
      'employees'
    );
  }

  saveExcelFile(
    buffer: any,
    fileName: string
  ): void {

    const data: Blob =

      new Blob([buffer], {

        type:
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
      });

    FileSaver.saveAs(
      data,
      fileName + '.xlsx'
    );
  }
  pageChanged(event: number) {

    this.p = event;

  }
}
