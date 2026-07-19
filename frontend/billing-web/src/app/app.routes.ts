import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard.component';
import { CustomersComponent } from './pages/customers.component';
import { InvoicesComponent } from './pages/invoices.component';
import { SettingsComponent } from './pages/settings.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'customers', component: CustomersComponent },
  { path: 'invoices', component: InvoicesComponent },
  { path: 'settings', component: SettingsComponent },
  { path: '**', redirectTo: 'dashboard' }
];