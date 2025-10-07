import { DatePipe } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProductsService } from '../../core/services/product.service';
import { SearchComponent } from "./search/search.component";
import { TableComponent } from "./table/table.component";

@Component({
  selector: 'app-home',
  imports: [SearchComponent, TableComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
  router = inject(Router)
  productsServices = inject(ProductsService)
  private destroyRef = inject(DestroyRef)
  isFetching = signal(false)
  error = signal('')

  products = this.productsServices.products;

  ngOnInit(): void {
    this.isFetching.set(true)

    const httpRef = this.productsServices.loadProducts()
    .subscribe({
      error:(e=>{
        this.error.set(e.message)
      }),
      complete:()=>{
        this.isFetching.set(false)
      }
    })

    this.destroyRef.onDestroy(()=>{
      httpRef.unsubscribe()
    })
  }

  navigateToForm(){
    this.router.navigate(['/form'])
  }

}
