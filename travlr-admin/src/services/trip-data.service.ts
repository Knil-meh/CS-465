// services/trip-data.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {
  private apiBaseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  public getTrips(): Observable<Trip[]> {
    const url: string = `${this.apiBaseUrl}/trips`;
    return this.http.get<Trip[]>(url);
  }

  public getTrip(tripCode: string): Observable<Trip> {
    const url: string = `${this.apiBaseUrl}/trips/${tripCode}`;
    return this.http.get<Trip>(url);
  }

  public addTrip(trip: Trip): Observable<Trip> {
    const url: string = `${this.apiBaseUrl}/trips`;
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
    return this.http.post<Trip>(url, trip, httpOptions);
  }

  public updateTrip(trip: Trip): Observable<Trip> {
    const url: string = `${this.apiBaseUrl}/trips/${trip.code}`;
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
    return this.http.put<Trip>(url, trip, httpOptions);
  }

  public deleteTrip(tripCode: string): Observable<any> {
    const url: string = `${this.apiBaseUrl}/trips/${tripCode}`;
    return this.http.delete(url);
  }
}
