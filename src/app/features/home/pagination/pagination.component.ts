import { Component, inject, input } from '@angular/core';
import { ProductsService } from '../../../core/services/product.service';


@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent {
  resultsNumber = input<number| undefined>();
  productsService = inject(ProductsService)
  itemsPerPage = this.productsService.pageSize
  page = this.productsService.page.asReadonly()
  

  onPreviousPage(){
    this.productsService.previousPage().subscribe();
  }

  onNextPage(){
    this.productsService.nextPage().subscribe();
  }

  onItemsPerPageChange(event: Event) {    
    this.productsService.changePageSize((event.target as HTMLSelectElement).value).subscribe();
  }

}
