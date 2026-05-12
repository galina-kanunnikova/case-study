import { Routes } from '@angular/router';
import {AppFrameComponent} from './ui-components/app-frame-component/app-frame-component';
import {TaskListComponent} from './ui-components/task-list-component/task-list-component';
import {TaskDetailedViewComponent} from './ui-components/task-detailed-view-component/task-detailed-view-component';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => AppFrameComponent,
    children: [
      { path: '', redirectTo: 'tasks/open', pathMatch: 'full' },
      {
        path: 'tasks/open',
        loadComponent: () => TaskListComponent,
        data: { status: 'open' },
      },
      {
        path: 'tasks/closed',
        loadComponent: () => TaskListComponent,
        data: { status: 'closed' },
      },
      {
        path: 'tasks/:id',
        loadComponent: () => TaskDetailedViewComponent,
      },
    ],
  },
];
