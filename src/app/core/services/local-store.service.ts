import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { AppState } from '../models/todo.models';

const STORAGE_KEY = 'todo.app.v1';

const DEFAULT_STATE: AppState = {
  tasks: [],
  categories: []
};

@Injectable({ providedIn: 'root' })
export class LocalStoreService {
  private readonly stateSubject = new BehaviorSubject<AppState>(this.loadState());

  readonly state$ = this.stateSubject.asObservable();

  get snapshot(): AppState {
    return this.stateSubject.value;
  }

  update(mutator: (current: AppState) => AppState): void {
    const nextState = mutator(this.stateSubject.value);
    this.stateSubject.next(nextState);
    this.persistState(nextState);
  }

  private loadState(): AppState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return DEFAULT_STATE;
      }

      const parsed = JSON.parse(raw) as AppState;
      if (!Array.isArray(parsed.tasks) || !Array.isArray(parsed.categories)) {
        return DEFAULT_STATE;
      }

      return parsed;
    } catch {
      return DEFAULT_STATE;
    }
  }

  private persistState(state: AppState): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}
