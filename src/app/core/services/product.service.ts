import { HttpClient } from '@angular/common/http';
import { effect, inject, Injectable, signal } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product } from '../models/products.model';

@Injectable({
  providedIn: 'root',
})
export class ProductsService{
    private httpClient = inject(HttpClient)
    private productsList = signal<Product[]>([])
    page = signal(1);
    pageSize = signal(5);
    hasMoreContent = signal(true)
    private totalItems = signal(100); 
    pageSizes = [5, 10, 20];
    totalPages = signal(Math.ceil(this.totalItems() / this.pageSize()));

    products = this.productsList.asReadonly()

    constructor() {
        effect(() => {
            this.totalPages.set(Math.ceil(this.totalItems() / this.pageSize()));
            this.hasMoreContent.set(this.page() < this.totalPages());
        });

        effect(() => {
            this.hasMoreContent.set(this.page() < this.totalPages());
        });
    }


    loadProducts(){
        return this.httpClient.get<{data: Product[], total:number}>(`${environment.apiUrl}/bp/products?page=${this.page()}&pageSize=${this.pageSize()}`)
        .pipe(map(data=> {
            this.productsList.set(data.data)
            this.totalItems.set(data.total)
        }))
    }

    searchProducts(term:string){
        if(!term){
            return this.loadProducts() 
        }
        return this.httpClient.get<{data: Product[], total:number}>(`${environment.apiUrl}/bp/products/search?term=${term}&page=${this.page()}&pageSize=${this.pageSize()}`)
        .pipe(map(data=>  {
            this.productsList.set(data.data)
            this.totalItems.set(data.total)
        }))
    }

    previousPage() {
        if (this.page() > 1) this.page.update(oldvalue =>--oldvalue);
        return this.loadProducts()
    }
    
    nextPage() {
        if (this.page() < this.totalPages()) this.page.update(oldvalue =>++oldvalue)
        return this.loadProducts()
    }

    changePageSize(value:string) {
        this.pageSize.set(+value);
        this.page.set(1); 
        this.totalPages.set(Math.ceil(this.totalItems() / this.pageSize()));
        return this.loadProducts()
    }

    addProduct(product:Product){
        return this.httpClient.post<{message:string, data:Product}>(`${environment.apiUrl}/bp/products`,product)
        .pipe(map(data=> data.data))
    }

    updateProduct(product:Product){
        return this.httpClient.put<{message:string, data:Product}>(`${environment.apiUrl}/bp/products/${product.id}`,product)
        .pipe(map(data=> data.data))
    }

    deleteProduct(id:string){
        return this.httpClient.delete<{message:string}>(`${environment.apiUrl}/bp/products/${id}`)
    }

    removeTempProduct(id:string){
        this.productsList.update(oldProducts =>{
            const filteredProducts = oldProducts.filter(p => p.id!== id)
            return filteredProducts
        })
    }

    getProductById(id:string){
        return this.httpClient.get<Product>(`${environment.apiUrl}/bp/products/${id}`)
    }
}