import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  apiUrl = 'http://localhost:5100/api/Employees';

  constructor(private http: HttpClient) { }

  getEmployees() {
    return this.http.get(this.apiUrl);
  }

  addEmployee(data: any) {
    return this.http.post(this.apiUrl, data);
  }

  updateEmployee(id: number, data: any) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  deleteEmployee(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  bulkUpload(data: any) {

    return this.http.post(

      'http://localhost:5100/api/Employees/bulk-upload',

      data
    );
  }
}
