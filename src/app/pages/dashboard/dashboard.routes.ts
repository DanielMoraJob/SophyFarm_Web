import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth-guard';
import { LayoutPage } from '../../shared/pages/layout-page/layout-page';

export const dashboardRoutes: Routes = [
  {
   path: '',
    component: LayoutPage,
    canActivate: [authGuard],
    children: [
     {
      path: 'home',
      loadComponent: () => import('./home-page/home-page').then(m => m.HomePage),
      data: { title: 'Home' }
    },
    {
      path: 'products',
      loadComponent: () => import('./products-page/products-page').then(m => m.ProductsPage),
      data: { title: 'Productos' }
    },
    {
      path : 'movements',
      loadComponent: () => import('./movements-page/movements-page').then(m => m.MovementsPage),
      data: { title: 'Movimientos' }
    },
    {
      path : 'batchs',
      loadComponent: () => import('./batch-page/batch-page').then(m => m.BatchPage),
      data: { title: 'Lotes' }
    },
    {
      path : 'users',
      loadChildren: () => import('./users-page/users.routes').then(m => m.usersRoutes),
      data: { title: 'Usuarios' }
    },
    {
      path : 'reports',
      loadComponent: () => import('./reports-page/reports-page').then(m => m.ReportsPage),
      data: { title: 'Reportes' }
    },
    {
      path: '',
      redirectTo: 'home',
      pathMatch: 'full'
    }
    ]
  }
];
