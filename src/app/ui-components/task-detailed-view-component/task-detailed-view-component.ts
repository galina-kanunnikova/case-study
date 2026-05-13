import {Component, computed, inject, input, resource, Type} from '@angular/core';
import {TasksStore} from '../../state/tasks.store';
import {getTaskLabel, TASK_REGISTRY, TaskDetailComponent} from '../../task-registry';
import {RouterLink} from '@angular/router';
import { TaskType } from '../../models/task.model';
import {NgComponentOutlet} from '@angular/common';

@Component({
  selector: 'app-task-detailed-view-component',
  imports: [
    RouterLink,
    NgComponentOutlet
  ],
  templateUrl: './task-detailed-view-component.html',
  styleUrl: './task-detailed-view-component.css',
})
export class TaskDetailedViewComponent {
  readonly id = input.required<string>();

  private readonly tasksStore = inject(TasksStore);

  protected readonly task = computed(() =>
    this.tasksStore.openTasks().find((t) => t.id === this.id()),
  );

  protected readonly typeLabel = computed(() => {
    const t = this.task();
    return t ? getTaskLabel(t.type) : '';
  });

  private readonly detailComponentResource = resource({
    params: () => this.task()?.type,
    loader: async ({ params: type }): Promise<Type<TaskDetailComponent> | undefined> => {
      if (!type) return undefined;
      return TASK_REGISTRY[type].loadDetailComponent();
    },
  });

  protected readonly detailComponent = computed<Type<TaskDetailComponent> | undefined>(
    () => this.detailComponentResource.value(),
  );

  protected readonly componentInputs = computed(() => {
    const t = this.task();
    return t ? { task: t } : {};
  });
}
