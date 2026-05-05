import { Component } from '@angular/core';

interface Feedback {
  name: string;
  message: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {

  name = '';
  message = '';
  feedbackList: Feedback[] = [];

  submitFeedback() {
    if (this.name && this.message) {
      this.feedbackList.push({
        name: this.name,
        message: this.message
      });

      this.name = '';
      this.message = '';
    }
  }
}