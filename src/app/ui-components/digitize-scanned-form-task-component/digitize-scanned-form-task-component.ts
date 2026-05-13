import {Component, computed, effect, inject, input, signal} from '@angular/core';
import {DigitizeScannedFormTask, TaskType} from '../../models/task.model';
import {TasksStore} from '../../state/tasks.store';
import {Router} from '@angular/router';
import {Claimant} from '../../models/claimant.model';
import {Doctor} from '../../models/doctor.model';
import {DoctorSearchComponent} from '../doctor-search-component/doctor-search-component';
import {DoctorSearchStore} from '../doctor-search-component/doctor-search.store';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';

@Component({
  selector: 'app-digitize-scanned-form-task-component',
  imports: [
    DoctorSearchComponent
  ],
  templateUrl: './digitize-scanned-form-task-component.html',
  styleUrl: './digitize-scanned-form-task-component.css',
  providers: [DoctorSearchStore],
})
export class DigitizeScannedFormTaskComponent {
  readonly task = input.required<DigitizeScannedFormTask>();

  private readonly tasksStore = inject(TasksStore);
  private readonly router = inject(Router);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly damageNumber = signal<string>('');
  protected readonly claimant = signal<Claimant>({});
  protected readonly doctors = signal<Doctor[]>([{}]);

  /** PDF-Daten als data-URL für die Vorschau. */
  protected readonly pdfDataUrl = computed<SafeResourceUrl | null>(() => {
    const t = this.task?.();
    if (!t?.form) return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `data:application/pdf;base64,${t.form}`,
    );
  });

  constructor() {
  }

  protected onClaimantChange(field: keyof Claimant, value: string): void {
    this.claimant.update((c) => ({ ...c, [field]: value }));
  }

  protected onDoctorChange(index: number, field: keyof Doctor, value: string): void {
    this.doctors.update((list) =>
      list.map((d, i) => (i === index ? { ...d, [field]: value } : d)),
    );
  }

  protected onDoctorFromDb(index: number, doctor: Doctor): void {
    this.doctors.update((list) =>
      list.map((d, i) => (i === index ? { ...doctor } : d)),
    );
  }

  protected addDoctor(): void {
    this.doctors.update((list) => [...list, {}]);
  }

  protected removeDoctor(index: number): void {
    this.doctors.update((list) => list.filter((_, i) => i !== index));
  }

  protected onSubmit(): void {
    this.tasksStore.submitTask({
      taskId: this.task().id,
      submission: {
        id: this.task().id,
        type: TaskType.DigitizeScannedForm,
        damageNumber: this.damageNumber(),
        claimant: this.claimant(),
        doctors: this.doctors(),
      },
    });
    this.router.navigate(['/tasks/closed']);
  }
}
