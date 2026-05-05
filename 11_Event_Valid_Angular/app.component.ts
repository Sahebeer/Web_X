import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {

  message = '';

  submit(form: any) {
    if (form.valid) {
      this.message = "Form Submitted Successfully";
    } else {
      this.message = "Form Invalid";
    }
  }
}