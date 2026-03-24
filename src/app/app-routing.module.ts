import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

import {
  categoryEnabledCanActivate,
  categoryEnabledCanMatch
} from './core/guards/category-enabled.guard';

const routes: Routes = [
  {
    path: 'tasks',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'categories',
    canMatch: [categoryEnabledCanMatch],
    canActivate: [categoryEnabledCanActivate],
    loadChildren: () => import('./categories/categories.module').then((m) => m.CategoriesPageModule)
  },
  {
    path: '',
    redirectTo: 'tasks',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'tasks'
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
