import { Component } from '@angular/core';

@Component({

  selector: 'app-root',

  templateUrl: './app.component.html',

  styleUrls: ['./app.component.css']

})

export class AppComponent {

  darkMode = false;

  currentView = 'list';

  toggleTheme() {

    this.darkMode =
      !this.darkMode;

    if (this.darkMode) {

      document.body.classList
        .add('dark-mode');
    }

    else {

      document.body.classList
        .remove('dark-mode');
    }
  }

  show(view: string) {

    this.currentView = view;
  }
}
