import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {environment} from '../../environments/environments';
import {Observable} from 'rxjs';
import {Doctor} from '../models/doctor.model';

@Injectable({
  providedIn: 'root',
})
export class DoctorApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  /** GET /doctors/search?q=…  */
  search(query: string): Observable<Doctor[]> {
    const params = new HttpParams().set('q', query);
    return this.http.get<Doctor[]>(`${this.baseUrl}/doctors/search`, { params });
  }
}
