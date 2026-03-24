import { Injectable } from '@angular/core';
import { map } from 'rxjs';

import { Task } from '../models/todo.models';
import { LocalStoreService } from './local-store.service';

@Injectable({ providedIn: 'root' })
export class TasksService {
  readonly tasks$ = this.localStore.state$.pipe(
    map((state) => state.tasks)
  );

  constructor(private readonly localStore: LocalStoreService) {}

  addTask(title: string, categoryId: string | null): void {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }

    const timestamp = Date.now();
    const newTask: Task = {
      id: this.createId(),
      title: trimmedTitle,
      completed: false,
      categoryId,
      createdAt: timestamp,
      updatedAt: timestamp
    };

    this.localStore.update((state) => ({
      ...state,
      tasks: [newTask, ...state.tasks]
    }));
  }

  toggleCompleted(taskId: string, completed: boolean): void {
    this.localStore.update((state) => ({
      ...state,
      tasks: state.tasks.map((task) => {
        if (task.id !== taskId) {
          return task;
        }

        return {
          ...task,
          completed,
          updatedAt: Date.now()
        };
      })
    }));
  }

  deleteTask(taskId: string): void {
    this.localStore.update((state) => ({
      ...state,
      tasks: state.tasks.filter((task) => task.id !== taskId)
    }));
  }

  private createId(): string {
    if ('randomUUID' in crypto) {
      return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
}
