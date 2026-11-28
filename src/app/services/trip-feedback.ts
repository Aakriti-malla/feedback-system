import { computed, Injectable, signal } from '@angular/core';
import { DriverStats, Feedback, Trip } from '../models/common.model';

@Injectable({
  providedIn: 'root',
})
export class TripFeedback {
  readonly trips = signal<Trip[]>([
    { tripId: 'TRIP-2041', driverId: 'DRV-88', driverName: 'Ramesh K' },
    { tripId: 'TRIP-2042', driverId: 'DRV-88', driverName: 'Ramesh K' },
    { tripId: 'TRIP-2043', driverId: 'DRV-12', driverName: 'Suresh P' },
  ]);

  readonly submissions = signal<Feedback[]>([]);

  readonly availableTrips = computed(() => {
    const ratedTripIds = new Set(this.submissions().map((item) => item.tripId));

    return this.trips().filter((trip) => !ratedTripIds.has(trip.tripId));
  });

  readonly driverStats = computed<DriverStats[]>(() => {
    const trips = this.trips();
    const submissions = this.submissions();

    return trips.reduce((stats: DriverStats[], trip) => {
      let driver = stats.find((item) => item.driverId === trip.driverId);

      if (!driver) {
        driver = {
          driverId: trip.driverId,
          driverName: trip.driverName,
          tripCount: 0,
          totalRatings: 0,
          averageRating: null,
        };

        stats.push(driver);
      }

      driver.tripCount++;

      const driverRatings = submissions.filter((item) => {
        const ratedTrip = trips.find((t) => t.tripId === item.tripId);

        return ratedTrip?.driverId === trip.driverId;
      });

      driver.totalRatings = driverRatings.length;

      driver.averageRating =
        driver.totalRatings > 0
          ? driverRatings.reduce((sum, item) => sum + item.rating, 0) / driver.totalRatings
          : null;

      return stats;
    }, []);
  });

  submitFeedback(feedback: Feedback): boolean {
    const tripExists = this.trips().some(trip => trip.tripId === feedback.tripId);

    if(!tripExists) return false;

    const alreadyRated = this.submissions().some(trip => trip.tripId === feedback.tripId);

    if(alreadyRated) return false;

    this.submissions.update(curr => [...curr, feedback]);

    return true;
  }
}
