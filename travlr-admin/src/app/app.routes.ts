import { Routes } from '@angular/router';
import { TripList } from './trip-list/trip-list';
import { AddTrip } from './add-trip/add-trip';
import { EditTripComponent } from './edit-trip/edit-trip';

export const routes: Routes = [
  { path: '', component: TripList },
  { path: 'add-trip', component: AddTrip },
  { path: 'edit-trip', component: EditTripComponent },
  { path: '**', redirectTo: '' }
];
