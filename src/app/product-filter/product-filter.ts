// productfilter.component.ts
import { Component, signal, computed } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-productfilter',
  standalone: true,
  imports: [NgFor, NgIf],
  template: `
    <h2>Lọc sản phẩm theo tên</h2>

    <input
      type="text"
      placeholder="Nhập tên sản phẩm..."
      (input)="onSearch($any($event.target).value)"
    />

    <p *ngIf="filteredProducts().length === 0">
      Không tìm thấy sản phẩm nào.
    </p>

    <ul>
      <li *ngFor="let p of filteredProducts()">
        {{ p.name }} - {{ p.price }}₫
      </li>
    </ul>
  `,
})
export class ProductFilterComponent {
  products = signal<Product[]>([
    { id: 1, name: 'iPhone', price: 20000000 },
    { id: 2, name: 'Samsung Galaxy', price: 15000000 },
    { id: 3, name: 'Xiaomi', price: 8000000 },
  ]);

  search = signal('');

  filteredProducts = computed(() => {
    const keyword = this.search().toLowerCase().trim();
    if (!keyword) return this.products();

    return this.products().filter(p =>
      p.name.toLowerCase().includes(keyword),
    );
  });

  onSearch(value: string) {
    this.search.set(value);
  }
}
