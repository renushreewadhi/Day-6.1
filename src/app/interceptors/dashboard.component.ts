import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html'
})

export class DashboardComponent {

  pieChartLabels = [

    'HR',
    'IT',
    'Finance',
    'Marketing'

  ];

  pieChartDatasets = [

    {
      data: [5, 10, 7, 3]
    }

  ];

  pieChartType: any = 'pie';
}
