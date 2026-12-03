import { Routes } from '@angular/router';
import { Page404Page } from './pages/page404/page404.page';
import { HomePage } from './pages/home/home.page';
import { FormUserPage } from './pages/form-user/form-user.page';
import { UserDetailsPage } from './pages/user-details/user-details.page';

export const routes: Routes = [
    {path: '', pathMatch: 'full', redirectTo: 'home'},
    {path: 'home', component: HomePage},
    {path: 'newuser', component: FormUserPage},
    {path: 'updateuser/:id', component: FormUserPage},
    {path: 'user/:id', component: UserDetailsPage},

    {path: '**', component: Page404Page}
];
