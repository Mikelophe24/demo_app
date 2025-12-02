// app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { ProductFilterComponent } from './product-filter/product-filter';
import { TodoListComponent } from './todo-app/todo-app';
export const routes: Routes = [
  {
    path: '',
    component: HomeComponent, // 👈 Trang chính
  },
  {
    path: 'filter',
    component: ProductFilterComponent, // 👈 Trang lọc sản phẩm
  },
  {
    path: 'todos',
    component: TodoListComponent, // 👈 Trang lọc sản phẩm
  },
];
