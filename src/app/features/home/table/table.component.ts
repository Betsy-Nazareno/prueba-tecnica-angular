import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Product } from '../../../core/models/products.model';
import { MenuComponent } from "../menu/menu.component";
import { PaginationComponent } from "../pagination/pagination.component";

@Component({
  selector: 'app-table',
  imports: [PaginationComponent, MenuComponent, DatePipe],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent {
  products = input<Product[]>([])

}
