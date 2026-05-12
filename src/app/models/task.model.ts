import {Doctor} from './doctor.model';

export const TaskType = {
  CheckManualDoctor: 'CHECK_MANUAL_DOCTOR',
  DigitizeScannedForm: 'DIGITIZE_SCANNED_FORM',
} as const;

export type TaskType = typeof TaskType[keyof typeof TaskType];

interface TaskEntry {
  id: string;
  type: TaskType;
}

export interface CheckManualDoctorTask extends TaskEntry {
  type: typeof TaskType.CheckManualDoctor;
  doctor?: Doctor;
}

export interface DigitizeScannedFormTask extends TaskEntry {
  type: typeof TaskType.DigitizeScannedForm;
  form?: string;
}
export type Task = CheckManualDoctorTask | DigitizeScannedFormTask;
