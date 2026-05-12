import {Task} from '../models/task.model';
import {TaskSubmission} from '../models/task-submission';
import {patchState, signalStore, withComputed, withMethods, withState} from '@ngrx/signals';
import {computed, inject} from '@angular/core';
import {TaskApiService} from '../api/task-api-service';
import {rxMethod} from '@ngrx/signals/rxjs-interop';
import {catchError, of, pipe, switchMap, tap} from 'rxjs';

interface TasksState {
  openTasks: Task[];
  closedTasks: TaskSubmission[];
  loading: boolean;
  error: string | null;
}
const initialState: TasksState = {
  openTasks: [],
  closedTasks: [],
  loading: false,
  error: null,
};

export const TasksStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed((store) => ({
    openCount: computed(() => store.openTasks().length),
    closedCount: computed(() => store.closedTasks().length),
  })),

  withMethods((store, api = inject(TaskApiService)) => ({
    /** Lädt offene Tasks vom Backend in den State. */
    loadOpenTasks: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        switchMap(() =>
          api.getOpenTasks().pipe(
            tap((openTasks) => patchState(store, { openTasks, loading: false })),
            catchError((err) => {
              patchState(store, { error: errorMessage(err), loading: false });
              return of([]);
            }),
          ),
        ),
      ),
    ),

    /** Lädt geschlossene Tasks vom Backend in den State. */
    loadClosedTasks: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        switchMap(() =>
          api.getClosedTasks().pipe(
            tap((closedTasks) => patchState(store, { closedTasks, loading: false })),
            catchError((err) => {
              patchState(store, { error: errorMessage(err), loading: false });
              return of([]);
            }),
          ),
        ),
      ),
    ),

    /**
     * Submitted einen Task. Nach Erfolg:
     * - aus openTasks entfernen
     * - in closedTasks aufnehmen
     */
    submitTask: rxMethod<{ taskId: string; submission: TaskSubmission }>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        switchMap(({ taskId, submission }) =>
          api.submit(taskId, submission).pipe(
            tap(() =>
              patchState(store, {
                openTasks: store.openTasks().filter((t) => t.id !== taskId),
                closedTasks: [...store.closedTasks(), submission],
                loading: false,
              }),
            ),
            catchError((err) => {
              patchState(store, { error: errorMessage(err), loading: false });
              return of(void 0);
            }),
          ),
        ),
      ),
    ),
  })),
);

function errorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return 'Unbekannter Fehler beim Backend-Aufruf.';
}
