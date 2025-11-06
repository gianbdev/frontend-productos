// productos.routes.ts
import { Routes } from '@angular/router';
import { ListProductosComponent } from './pages/list-productos/list-productos.component';
import { FormProductosComponent } from './pages/form-productos/form-productos.component';

export const PRODUCTOS_ROUTES: Routes = [
  { path: '', component: ListProductosComponent },
  { path: 'nuevo', component: FormProductosComponent },
  { path: 'editar/:id', component: FormProductosComponent },
];
