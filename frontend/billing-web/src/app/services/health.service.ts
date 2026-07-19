import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface HealthStatus {
  status: string;
  service?: string;
  timestamp?: string;
  [key: string]: unknown;
}

@Injectable({
  providedIn: 'root'
})
export class HealthService {
  readonly apiBaseUrl = 'https://localhost:7276';

  constructor(private readonly http: HttpClient) {}

  getHealth(): Observable<HealthStatus> {
    return this.http.get<HealthStatus>(`${this.apiBaseUrl}/health`);
  }
}