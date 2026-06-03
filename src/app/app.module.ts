import { NgModule } from '@angular/core';

import { BrowserModule }
  from '@angular/platform-browser';

import { AppRoutingModule }
  from './app-routing.module';

import { AppComponent }
  from './app.component';

import { EmployeeListComponent }
  from './components/employee-list/employee-list.component';

import { EmployeeAddComponent }
  from './components/employee-add/employee-add.component';

import { EmployeeEditComponent }
  from './components/employee-edit/employee-edit.component';

import { DashboardComponent }
  from './dashboard/dashboard.component';

import { BulkUploadComponent }
  from './bulk-upload/bulk-upload.component';

import { LoginComponent }
  from './login/login.component';

import { BrowserAnimationsModule }
  from '@angular/platform-browser/animations';

import { HttpClientModule }
  from '@angular/common/http';

import { FormsModule }
  from '@angular/forms';

import { ReactiveFormsModule }
  from '@angular/forms';

import { NgxPaginationModule }
  from 'ngx-pagination';

import { ToastrModule }
  from 'ngx-toastr';

import { NgChartsModule }
  from 'ng2-charts';

@NgModule({

  declarations: [

    AppComponent,

    EmployeeEditComponent,

    BulkUploadComponent,

    DashboardComponent

  ],

  imports: [

    BrowserModule,

    AppRoutingModule,

    BrowserAnimationsModule,

    HttpClientModule,

    FormsModule,

    ReactiveFormsModule,

    NgxPaginationModule,

    NgChartsModule,

    ToastrModule.forRoot(),

    EmployeeListComponent,

    EmployeeAddComponent,

    LoginComponent

  ],

  providers: [],

  bootstrap: [AppComponent]

})

export class AppModule { }
