import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { Doctor } from '../models/doctor.model';
import {environment} from '../../environments/environments';
import {DoctorApiService} from './doctor-api-service';

describe('DoctorApiService', () => {
  let service: DoctorApiService;
  let httpMock: HttpTestingController;
  const baseUrl = environment.apiBaseUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DoctorApiService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(DoctorApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('GET /doctors/search mit Query-Parameter q', () => {
    const expected: Doctor[] = [{ name: 'Dr. Test' }];

    service.search('test').subscribe((results) => {
      expect(results).toEqual(expected);
    });

    const req = httpMock.expectOne(
      (r) =>
        r.url === `${baseUrl}/doctors/search` && r.params.get('q') === 'test',
    );
    expect(req.request.method).toBe('GET');
    req.flush(expected);
  });
});
