import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home.page';
import { Error404Page } from './pages/error404/error404.page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'homePage' },
  { path: 'home', component: HomePage },

  { path: '**', component: Error404Page },
];
