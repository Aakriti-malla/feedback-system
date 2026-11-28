import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-rating',
  imports: [],
  templateUrl: './rating.html',
  styleUrl: './rating.css',
})
export class Rating {
  @Input() rating: number | null = null;
  @Output() ratingChange = new EventEmitter<number>();

  hoverRating = 0;

  stars = [1, 2, 3, 4, 5];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['rating'] && this.rating === null) {
      this.hoverRating = 0;
    }
  }

  onHover(value: number){
    this.hoverRating = value;
  }

  onLeave() {
    this.hoverRating = 0;
  }

  selectRating(value: number) {
    this.ratingChange.emit(value);
  }

  isActive(value: number): boolean {
    const activeRating = this.hoverRating || this.rating || 0;
    return value <= activeRating;
  }
}
