import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './layout/layout';
import { AdminGuard } from '../auth/admin.guard';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    canMatch: [AdminGuard],
    children: [
      { path: '', loadComponent: () => import('./dashboard/dashboard').then(m => m.DashboardComponent) },
      { path: 'inventario', loadComponent: () => import('./inventory/inventory').then(m => m.InventoryComponent) },
      { path: 'proveedores', loadComponent: () => import('./suppliers/suppliers').then(m => m.SuppliersComponent) },
      { path: 'ordenes', loadComponent: () => import('./orders/orders').then(m => m.OrdersComponent) },
      { path: 'reportes', loadComponent: () => import('./reports/reports').then(m => m.ReportsComponent) },
      { path: 'config', loadComponent: () => import('./settings/settings').then(m => m.SettingsComponent) },
    ]
  }
];
