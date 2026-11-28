export type Rating = 1 | 2 | 3 | 4 | 5;

export interface Trip {
  tripId: string;
  driverId: string;
  driverName: string;
}

export interface Feedback {
  tripId: string;
  rating: Rating;
  onTime: boolean | null;
  cleanCab: boolean | null;
  comment?: string;
}

export interface DriverStats {
  driverId: string;
  driverName: string;
  tripCount: number;
  totalRatings: number;
  averageRating: number | null;
}
