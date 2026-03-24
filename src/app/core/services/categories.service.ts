import { Injectable } from '@angular/core';
import { map } from 'rxjs';

import { Category } from '../models/todo.models';
import { LocalStoreService } from './local-store.service';

@Injectable({ providedIn: 'root' })
export class CategoriesService {
  readonly categories$ = this.localStore.state$.pipe(
    map((state) => state.categories)
  );

  constructor(private readonly localStore: LocalStoreService) {}

  createCategory(name: string): void {
    const trimmedName = name.trim();
    if (!trimmedName) {
      return;
    }

    const duplicate = this.localStore.snapshot.categories.some(
      (category) => category.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (duplicate) {
      return;
    }

    const timestamp = Date.now();
    const newCategory: Category = {
      id: this.createId(),
      name: trimmedName,
      createdAt: timestamp,
      updatedAt: timestamp
    };

    this.localStore.update((state) => ({
      ...state,
      categories: [newCategory, ...state.categories]
    }));
  }

  updateCategory(categoryId: string, name: string): void {
    const trimmedName = name.trim();
    if (!trimmedName) {
      return;
    }

    const duplicate = this.localStore.snapshot.categories.some(
      (category) =>
        category.id !== categoryId &&
        category.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (duplicate) {
      return;
    }

    this.localStore.update((state) => ({
      ...state,
      categories: state.categories.map((category) => {
        if (category.id !== categoryId) {
          return category;
        }

        return {
          ...category,
          name: trimmedName,
          updatedAt: Date.now()
        };
      })
    }));
  }

  deleteCategory(categoryId: string): void {
    this.localStore.update((state) => ({
      ...state,
      categories: state.categories.filter((category) => category.id !== categoryId),
      tasks: state.tasks.map((task) => {
        if (task.categoryId !== categoryId) {
          return task;
        }

        return {
          ...task,
          categoryId: null,
          updatedAt: Date.now()
        };
      })
    }));
  }

  private createId(): string {
    if ('randomUUID' in crypto) {
      return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
}
