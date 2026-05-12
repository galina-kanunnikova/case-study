import {TaskType} from './task.model';
import {Doctor} from './doctor.model';
import {Claimant} from './claimant.model';

interface TaskSubmissionEntry {
  id: string;
  type: TaskType;
}

export interface CheckManualDoctorTaskSubmission extends TaskSubmissionEntry {
  type: typeof TaskType.CheckManualDoctor;
  doctor?: Doctor;
}

export interface DigitizeScannedFormTaskSubmission extends TaskSubmissionEntry {
  type: typeof TaskType.DigitizeScannedForm;
  doctors?: Doctor[];
  claimant?: Claimant;
  damageNumber?: string;
}

export type TaskSubmission =
  | CheckManualDoctorTaskSubmission
  | DigitizeScannedFormTaskSubmission;
