import {Component, inject} from '@angular/core';
import {TasksStore} from '../../state/tasks.store';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-app-frame-component',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './app-frame-component.html',
  styleUrl: './app-frame-component.css',
})
export class AppFrameComponent {
  protected readonly tasksStore = inject(TasksStore);

  constructor() {
    this.tasksStore.loadOpenTasks();
    this.tasksStore.loadClosedTasks();
  }
}
