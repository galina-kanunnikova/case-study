import {Component, computed, inject, input} from '@angular/core';
import {TasksStore} from '../../state/tasks.store';
import {TaskType, Task} from '../../models/task.model';
import {RouterLink} from '@angular/router';
import {TaskSubmission} from '../../models/task-submission';
import {getTaskLabel} from '../../task-registry';

type TaskStatus = 'open' | 'closed';
interface Row {
  id: string;
  taskTypeLabel: string;
  claimant: string;
  statusLabel: string;
  statusTone: 'open' | 'done';
}
@Component({
  selector: 'app-task-list-component',
  imports: [
    RouterLink
  ],
  templateUrl: './task-list-component.html',
  styleUrl: './task-list-component.css',
})
export class TaskListComponent {
  /** Route-Parameter, kommt aus `data: { mode: 'open' }` in den Routes. */
  readonly status = input.required<TaskStatus>();

  private readonly tasksStore = inject(TasksStore);

  protected readonly title = computed(() =>
    this.status() === 'open' ? 'Offene Tasks' : 'Geschlossene Tasks',
  );

  protected readonly rows = computed<Row[]>(() => {
    if (this.status() === 'open') {
      return this.tasksStore.openTasks().map((task) => this.openRow(task));
    }
    return this.tasksStore.closedTasks().map((sub) => this.closedRow(sub));
  });

  /** Offene Tasks haben laut Spec keinen Claimant. */
  private openRow(task: Task): Row {
    return {
      id: task.id,
      taskTypeLabel: getTaskLabel(task.type),
      claimant: '-',
      statusLabel: 'Offen',
      statusTone: 'open',
    };
  }

  /**
   * Geschlossene Tasks: Claimant nur bei DigitizeScannedFormTaskSubmission
   */
  private closedRow(sub: TaskSubmission): Row {
    const claimant =
      sub.type === TaskType.DigitizeScannedForm ? (sub.claimant?.name ?? '-') : '-';

    return {
      id: sub.id,
      taskTypeLabel: getTaskLabel(sub.type),
      claimant,
      statusLabel: 'Abgeschlossen',
      statusTone: 'done',
    };
  }

  protected readonly subtitle = computed(() => {
    const n = this.rows().length;
    return this.status() === 'open'
      ? `${n} Aufgaben warten auf Bearbeitung`
      : `${n} Aufgaben abgeschlossen`;
  });

  protected readonly tasks = computed(() =>
    this.status() === 'open'
      ? this.tasksStore.openTasks()
      : this.tasksStore.closedTasks(),
  );

  protected readonly loading = this.tasksStore.loading;
  protected readonly error = this.tasksStore.error;
}
