import { Component, signal } from '@angular/core';
import { Feedback } from './components/feedback/feedback';
import { Dashboard } from './components/dashboard/dashboard';

@Component({
  selector: 'app-root',
  imports: [Feedback, Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('feedback-system');
}
