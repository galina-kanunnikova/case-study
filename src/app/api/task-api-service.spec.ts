import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { Task, TaskType } from '../models/task.model';
import { TaskApiService } from "./task-api-service";
import {environment} from '../../environments/environments';
import {TaskSubmission} from '../models/task-submission';

describe('TaskApiService', () => {
  let service: TaskApiService;
  let httpMock: HttpTestingController;
  const baseUrl = environment.apiBaseUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TaskApiService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(TaskApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('GET /tasks ruft den richtigen Endpunkt auf', () => {
    const expected: Task[] = [
      { id: 'id-1', type: TaskType.CheckManualDoctor, doctor: { name: 'A' } },
    ];

    service.getOpenTasks().subscribe((tasks) => {
      expect(tasks).toEqual(expected);
    });

    const req = httpMock.expectOne(`${baseUrl}/tasks`);
    expect(req.request.method).toBe('GET');
    req.flush(expected);
  });

  it('GET /tasks/closed ruft den richtigen Endpunkt auf', () => {
    const expected: TaskSubmission[] = [
      { id: 'id-1', type: TaskType.CheckManualDoctor, doctor: { name: 'A' } },
    ];

    service.getClosedTasks().subscribe((subs) => {
      expect(subs).toEqual(expected);
    });

    const req = httpMock.expectOne(`${baseUrl}/tasks/closed`);
    expect(req.request.method).toBe('GET');
    req.flush(expected);
  });

  it('PUT /tasks/{id} sendet die Submission im Body', () => {
    const submission: TaskSubmission = {
      id: 'id-1',
      type: TaskType.CheckManualDoctor,
      doctor: { name: 'A' },
    };

    service.submit('id-1', submission).subscribe();

    const req = httpMock.expectOne(`${baseUrl}/tasks/id-1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(submission);
    req.flush(null);
  });
});
