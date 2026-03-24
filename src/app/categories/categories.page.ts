import { ChangeDetectionStrategy, Component } from '@angular/core';

import { Category } from '../core/models/todo.models';
import { CategoriesService } from '../core/services/categories.service';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.page.html',
  styleUrls: ['./categories.page.scss'],
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoriesPage {
  readonly categories$ = this.categoriesService.categories$;

  newCategoryName = '';
  editingCategoryId: string | null = null;
  editingCategoryName = '';

  constructor(private readonly categoriesService: CategoriesService) {}

  createCategory(): void {
    this.categoriesService.createCategory(this.newCategoryName);
    this.newCategoryName = '';
  }

  startEdit(category: Category): void {
    this.editingCategoryId = category.id;
    this.editingCategoryName = category.name;
  }

  saveEdit(): void {
    if (!this.editingCategoryId) {
      return;
    }

    this.categoriesService.updateCategory(this.editingCategoryId, this.editingCategoryName);
    this.cancelEdit();
  }

  cancelEdit(): void {
    this.editingCategoryId = null;
    this.editingCategoryName = '';
  }

  deleteCategory(categoryId: string): void {
    this.categoriesService.deleteCategory(categoryId);

    if (this.editingCategoryId === categoryId) {
      this.cancelEdit();
    }
  }

  trackByCategoryId(_: number, category: Category): string {
    return category.id;
  }
}
