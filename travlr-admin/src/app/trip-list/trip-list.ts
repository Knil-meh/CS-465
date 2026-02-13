import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { TripDataService } from '../../services/trip-data.service';
import { Trip } from '../../models/trip';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.css',
})
export class TripList implements OnInit {
  public trips: Trip[] = [];
  public message: string = '';

  constructor(
    private tripDataService: TripDataService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getTrips();
  }

  private getTrips(): void {
    this.message = 'Loading...';
    this.tripDataService.getTrips()
      .subscribe({
        next: (trips: Trip[]) => {
          this.trips = [...trips];
          this.message = trips.length > 0 ? '' : 'No trips found';
          this.cdr.detectChanges();
        },
        error: (error: any) => {
          this.message = 'Error loading trips: ' + (error.message || error);
        }
      });
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  public editTrip(tripCode: string): void {
    localStorage.setItem('tripCode', tripCode);
    this.router.navigate(['edit-trip']);
  }

  public deleteTrip(tripCode: string): void {
    if (confirm('Are you sure you want to delete this trip?')) {
      this.tripDataService.deleteTrip(tripCode)
        .subscribe({
          next: (response: any) => {
            this.message = 'Trip deleted successfully';
            this.getTrips();
          },
          error: (error: any) => {
            this.message = 'Error deleting trip: ' + error;
          }
        });
    }
  }
}
