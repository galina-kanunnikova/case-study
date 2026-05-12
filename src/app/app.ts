import {Component, effect, inject, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {TasksStore} from './state/tasks.store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('case-study');
  private readonly tasksStore = inject(TasksStore);

  constructor() {
    effect(() => {
      console.log('Open tasks:', this.tasksStore.openTasks());
      console.log('Loading:', this.tasksStore.loading());
      console.log('Error:', this.tasksStore.error());
    });
  }

  ngOnInit() {
    this.tasksStore.loadOpenTasks();
  }
}
