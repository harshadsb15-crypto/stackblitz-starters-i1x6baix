import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-categories-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories-sidebar.component.html',
  styleUrl: './categories-sidebar.component.css'
})
export class CategoriesSidebarComponent {
  categories: Category[] = [
    { name: 'e-Voucher', selected: true },
    { name: 'Products', selected: false },
    { name: 'Evergreen', selected: false },
    { name: 'Fashion & Retail', selected: false }
  ];

  appliedFilters: string[] = ['e-Voucher'];
}
