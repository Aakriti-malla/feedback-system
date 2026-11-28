import { Component, inject } from '@angular/core';
import { TripFeedback } from '../../services/trip-feedback';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [DecimalPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private tripFeedbackService = inject(TripFeedback);

  readonly driverStats = this.tripFeedbackService.driverStats;
}
