import { Component, effect, inject, signal } from '@angular/core';
import { ProductsService } from '../../../core/services/product.service';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  searchedProduct= signal('')
  private debounceTimeout: any;
  productsService = inject(ProductsService)
  error = signal('')

  constructor() {
    effect(() => {
      const value = this.searchedProduct(); 
      if (this.debounceTimeout) clearTimeout(this.debounceTimeout);
      
      this.debounceTimeout = setTimeout(() => {
        this.productsService.searchProducts(value)?.subscribe({
          error:(e=>{
            this.error.set(e.message)
          })
        })
      }, 500);
    });
  }
}
