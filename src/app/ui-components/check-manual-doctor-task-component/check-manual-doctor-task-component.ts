import {Component, computed, inject, input, signal} from '@angular/core';
import {CheckManualDoctorTask, TaskType} from '../../models/task.model';
import {TasksStore} from '../../state/tasks.store';
import {Doctor} from '../../models/doctor.model';
import {Router} from '@angular/router';
import {DoctorSearchComponent} from '../doctor-search-component/doctor-search-component';
import {DoctorSearchStore} from '../doctor-search-component/doctor-search.store';

type Source = 'manual' | 'db';

@Component({
  selector: 'app-check-manual-doctor-task-component',
  imports: [
    DoctorSearchComponent
  ],
  templateUrl: './check-manual-doctor-task-component.html',
  styleUrl: './check-manual-doctor-task-component.css',
  providers: [DoctorSearchStore],
})
export class CheckManualDoctorTaskComponent {
  readonly task = input.required<CheckManualDoctorTask>();
  private readonly tasksStore = inject(TasksStore);
  private readonly router = inject(Router);

  /** Read-only Original-Eingabe des Geschädigten. */
  protected readonly originalDoctor = computed<Doctor>(
    () => this.task().doctor ?? {},
  );

  /** Editierbarer Arzt — anfangs Kopie der Original-Eingabe. */
  protected readonly checkedDoctor = signal<Doctor>({});

  /** Herkunft der aktuellen Daten — Manuell oder aus DB übernommen. */
  protected readonly source = signal<Source>('manual');

  constructor() {
    queueMicrotask(() => this.checkedDoctor.set({ ...this.originalDoctor() }));
  }

  protected onDoctorFromDb(doctor: Doctor): void {
    this.checkedDoctor.set({ ...doctor });
    this.source.set('db');
  }

  protected onFieldChange(field: keyof Doctor, value: string): void {
    this.checkedDoctor.update((d) => ({ ...d, [field]: value }));
    this.source.set('manual');
  }

  protected onSubmit(): void {
    this.tasksStore.submitTask({
      taskId: this.task().id,
      submission: {
        id: this.task().id,
        type: TaskType.CheckManualDoctor,
        doctor: this.checkedDoctor(),
      },
    });
    this.router.navigate(['/tasks/closed']);
  }

}
