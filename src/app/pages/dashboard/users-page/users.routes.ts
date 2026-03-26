import { Routes } from "@angular/router";
import { UsersPage } from "./users-page";
import { authGuard } from "../../../core/guards/auth-guard";

export const usersRoutes: Routes = [
  {
    path: '',
    component: UsersPage,
    canActivate: [authGuard],
  },
  {
    path: 'create',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/create-update-user/create-update-user')
        .then(m => m.CreateUpdateUser)
  },
  {
    path: 'edit/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/create-update-user/create-update-user')
        .then(m => m.CreateUpdateUser)
  }
]
