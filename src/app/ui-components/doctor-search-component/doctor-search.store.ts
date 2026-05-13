import {patchState, signalStore, withMethods, withState} from "@ngrx/signals";
import {Doctor} from '../../models/doctor.model';
import {inject} from '@angular/core';
import { DoctorApiService } from "../../api/doctor-api-service";
import { rxMethod } from "@ngrx/signals/rxjs-interop";
import {catchError, debounceTime, distinctUntilChanged, of, pipe, switchMap, tap} from "rxjs";

interface DoctorSearchState {
  query: string;
  results: Doctor[];
  loading: boolean;
}

const initialState: DoctorSearchState = {
  query: '',
  results: [],
  loading: false,
};

export const DoctorSearchStore = signalStore(
  withState(initialState),

  withMethods((store, api = inject(DoctorApiService)) => ({
    search: rxMethod<string>(
      pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap((query) => patchState(store, { query, loading: query.length > 0 })),
        switchMap((query) => {
          if (query.length < 2) {
            patchState(store, { results: [], loading: false });
            return of([] as Doctor[]);
          }
          return api.search(query).pipe(
            tap((results) => patchState(store, { results, loading: false })),
            catchError(() => {
              patchState(store, { results: [], loading: false });
              return of([] as Doctor[]);
            }),
          );
        }),
      ),
    ),

    clear(): void {
      patchState(store, { query: '', results: [], loading: false });
    },
  })),
);
