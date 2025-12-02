import { Routes } from '@angular/router';
import { ServiceListComponent } from './components/service-list/service-list.component';
import { MethodDetailsComponent } from './components/method-details/method-details.component';

export const routes: Routes = [
    { path: '', component: ServiceListComponent },
    { path: 'service/:id', component: MethodDetailsComponent },
    { path: '**', redirectTo: '' }
];
