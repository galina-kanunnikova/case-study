import { Injectable, inject } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environments';
import {Observable} from 'rxjs';
import {Task} from '../models/task.model';
import {TaskSubmission} from '../models/task-submission';


@Injectable({
  providedIn: 'root',
})
export class TaskApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  getOpenTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.baseUrl}/tasks`);
  }

  /** GET /tasks/closed  */
  getClosedTasks(): Observable<TaskSubmission[]> {
    return this.http.get<TaskSubmission[]>(`${this.baseUrl}/tasks/closed`);
  }

  /** PUT /tasks/{taskId} */
  submit(taskId: string, submission: TaskSubmission): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/tasks/${taskId}`, submission);
  }
}
