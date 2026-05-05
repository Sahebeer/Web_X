import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {

  showMessage = true;

  items = [
    { name: 'Angular', type: 'Frontend' },
    { name: 'Django', type: 'Backend' },
    { name: 'MongoDB', type: 'Database' }
  ];

  toggle() {
    this.showMessage = !this.showMessage;
  }
}