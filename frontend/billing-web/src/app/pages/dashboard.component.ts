import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { HealthService, HealthStatus } from '../services/health.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="card">
      <h2>Dashboard</h2>
      <p>Welcome to Billing System.</p>
    </section>

    <section class="card">
      <h3>Backend Health</h3>

      <p *ngIf="loading">Checking backend...</p>

      <p *ngIf="!loading && health as h">
        Status: <strong>{{ h.status }}</strong>
      </p>

      <p *ngIf="error" style="color:#b91c1c;">
        {{ error }}
      </p>

      <small>Endpoint: {{ apiUrl }}/health</small>
    </section>
  `
})
export class DashboardComponent implements OnInit {
  private readonly healthService = inject(HealthService);

  loading = true;
  health: HealthStatus | null = null;
  error = '';
  apiUrl = this.healthService.apiBaseUrl;

  ngOnInit(): void {
    this.healthService.getHealth().subscribe({
      next: (res) => {
        this.health = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Backend health check failed. Verify API is running.';
        this.loading = false;
      }
    });
  }
}