import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BehaviorSubject, combineLatest, map, shareReplay } from 'rxjs';

import { Category, Task } from '../core/models/todo.models';
import { CategoriesService } from '../core/services/categories.service';
import { FeatureFlagsService } from '../core/services/feature-flags.service';
import { TasksService } from '../core/services/tasks.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomePage {
  readonly tasks$ = this.tasksService.tasks$;
  readonly categories$ = this.categoriesService.categories$;
  readonly categoryCreationEnabled$ = this.featureFlagsService.categoryCreationEnabled$;

  private readonly selectedCategoryId$ = new BehaviorSubject<string>('all');
  private readonly searchTerm$ = new BehaviorSubject<string>('');

  readonly filteredTasks$ = combineLatest([
    this.tasks$,
    this.selectedCategoryId$,
    this.searchTerm$
  ]).pipe(
    map(([tasks, selectedCategoryId, searchTerm]) => {
      const normalizedSearch = searchTerm.trim().toLowerCase();
      return tasks.filter((task) => {
        const categoryMatches =
          selectedCategoryId === 'all' ||
          (selectedCategoryId === 'none' && task.categoryId === null) ||
          task.categoryId === selectedCategoryId;
        const titleMatches =
          normalizedSearch.length === 0 || task.title.toLowerCase().includes(normalizedSearch);
        return categoryMatches && titleMatches;
      });
    }),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  readonly pendingTasksCount$ = this.tasks$.pipe(
    map((tasks) => tasks.filter((task) => !task.completed).length)
  );

  readonly completedTasksCount$ = this.tasks$.pipe(
    map((tasks) => tasks.filter((task) => task.completed).length)
  );

  readonly totalTasksCount$ = this.tasks$.pipe(
    map((tasks) => tasks.length)
  );

  newTaskTitle = '';
  newTaskCategoryId: string | null = null;
  selectedCategoryId = 'all';
  searchTerm = '';

  constructor(
    private readonly tasksService: TasksService,
    private readonly categoriesService: CategoriesService,
    private readonly featureFlagsService: FeatureFlagsService
  ) {}

  addTask(): void {
    this.tasksService.addTask(this.newTaskTitle, this.newTaskCategoryId);
    this.newTaskTitle = '';
  }

  onTaskChecked(taskId: string, completed: boolean): void {
    this.tasksService.toggleCompleted(taskId, completed);
  }

  deleteTask(taskId: string): void {
    this.tasksService.deleteTask(taskId);
  }

  setFilterCategory(categoryId: string): void {
    this.selectedCategoryId = categoryId;
    this.selectedCategoryId$.next(categoryId);
  }

  setSearchTerm(searchTerm: string): void {
    this.searchTerm = searchTerm;
    this.searchTerm$.next(searchTerm);
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.searchTerm$.next('');
  }

  getCategoryName(task: Task, categories: Category[]): string {
    if (!task.categoryId) {
      return 'Sin categoria';
    }

    return categories.find((category) => category.id === task.categoryId)?.name ?? 'Sin categoria';
  }

  trackByTaskId(_: number, task: Task): string {
    return task.id;
  }

}
