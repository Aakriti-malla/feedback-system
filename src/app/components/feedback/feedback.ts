import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TripFeedback } from '../../services/trip-feedback';
import { Feedback as FeedbackModel, Rating as RatingModel } from '../../models/common.model';
import { Rating } from '../rating/rating';

@Component({
  selector: 'app-feedback',
  imports: [ReactiveFormsModule, Rating],
  templateUrl: './feedback.html',
  styleUrl: './feedback.css',
})
export class Feedback {
  private fb = inject(FormBuilder);
  private tripFeedbackService = inject(TripFeedback);

  readonly trips = this.tripFeedbackService.trips;
  readonly submissions = this.tripFeedbackService.submissions;

  submissionMessage = '';

  feedbackForm = this.fb.group({
    tripId: ['', [Validators.required]],
    rating: this.fb.control<RatingModel | null>(null, Validators.required),
    onTime: this.fb.control<boolean | null>(null, Validators.required),
    cleanCab: this.fb.control<boolean | null>(null, Validators.required),
    comment: ['', Validators.maxLength(200)],
  });

  isTripRated(tripId: string): boolean {
    return this.submissions().some((submission) => submission.tripId === tripId);
  }

  onSubmit(): void {
    this.submissionMessage = '';

    if (this.feedbackForm.invalid) {
      this.feedbackForm.markAllAsTouched();
      return;
    }

    const { tripId, rating, onTime, cleanCab, comment } = this.feedbackForm.getRawValue();

    if (!tripId || rating === null || onTime === null || cleanCab === null) {
      return;
    }

    const feedback: FeedbackModel = {
      tripId,
      rating,
      onTime,
      cleanCab,
      ...(comment?.trim() ? { comment: comment.trim() } : {}),
    };

    const success = this.tripFeedbackService.submitFeedback(feedback);

    if (!success) {
      this.submissionMessage = 'Feedback could not be submitted. This trip may already be rated.';
      return;
    }

    this.feedbackForm.reset({
      tripId: '',
      rating: null,
      onTime: null,
      cleanCab: null,
      comment: '',
    });

    this.submissionMessage = 'Feedback submitted successfully.';
  }

  clearSubmissionMessage(): void {
    this.submissionMessage = '';
  }

  get selectedTrip() {
    const selectedTripId = this.feedbackForm.controls.tripId.value;

    return this.trips().find((trip) => trip.tripId === selectedTripId);
  }
}
