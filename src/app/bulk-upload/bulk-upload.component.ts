import { Component } from '@angular/core';

import * as Papa
  from 'papaparse';

import { EmployeeService }
  from '../services/employee.service';

@Component({

  selector: 'app-bulk-upload',

  templateUrl:
    './bulk-upload.component.html'
})

export class BulkUploadComponent {

  employees: any[] = [];

  constructor(

    private employeeService:
      EmployeeService

  ) { }

  onFileChange(event: any) {

    const file =
      event.target.files[0];

    Papa.parse(file, {

      header: true,

      skipEmptyLines: true,

      complete: (result: any) => {

        this.employees =
          result.data;

        console.log(
          this.employees
        );

        this.employeeService
          .bulkUpload(
            this.employees
          )

          .subscribe(() => {

            alert(
              'Bulk Upload Success'
            );

          });
      }
    });
  }
}
