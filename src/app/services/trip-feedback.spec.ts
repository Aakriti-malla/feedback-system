import { TestBed } from '@angular/core/testing';

import { TripFeedback } from './trip-feedback';

describe('TripFeedback', () => {
  let service: TripFeedback;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TripFeedback);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
