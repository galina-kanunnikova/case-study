import {TaskType} from './models/task.model';
import {Type} from '@angular/core';

export interface TaskDetailComponent {}

export interface TaskTypeConfig {
  label: string;
  loadDetailComponent: () => Promise<Type<TaskDetailComponent>>;
}

export const TASK_REGISTRY: Record<TaskType, TaskTypeConfig> = {
  [TaskType.CheckManualDoctor]: {
    label: 'Arzt-Prüfung',
    loadDetailComponent: () =>
      import(
        './ui-components/check-manual-doctor-task-component/check-manual-doctor-task-component'
        ).then((m) => m.CheckManualDoctorTaskComponent),
  },
  [TaskType.DigitizeScannedForm]: {
    label: 'Formular digitalisieren',
    loadDetailComponent: () =>
      import(
        './ui-components/digitize-scanned-form-task-component/digitize-scanned-form-task-component'
        ).then((m) => m.DigitizeScannedFormTaskComponent),
  },
};

export function getTaskLabel(type: TaskType): string {
  return TASK_REGISTRY[type].label;
}
