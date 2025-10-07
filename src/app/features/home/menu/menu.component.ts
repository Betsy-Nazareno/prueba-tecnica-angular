import { Component, HostListener, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProductsService } from '../../../core/services/product.service';
import { ModalComponent } from "../../../shared/modal/modal.component";

@Component({
  selector: 'app-menu',
  imports: [ModalComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  productId = input<string>('', {alias:'id'})
  productName = input<string>('', {alias:"name"})
  showMenu = signal(false)
  error = signal("")
  router = inject(Router)
  productsServices = inject(ProductsService)
  showModal = signal(false);

  toggleModal() {
    this.showModal.update(v => !v);
    this.showMenu.set(false)
  }

  closeModal(){
    this.showModal.set(false);
  }

  toggleMenu() {
    this.showMenu.update(value => !value);
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.menu-container')) {
      this.showMenu.set(false);
    }
  }

  onEdit(){
    this.router.navigate(["/form", this.productId()])
  }

  onDelete(){
    this.productsServices.deleteProduct(this.productId()).subscribe({
      error:(e=>{
        this.error.set(e.message)
      }),
      complete:(()=>{
        this.closeModal()
        this.productsServices.removeTempProduct(this.productId())
      })
    })
  }
}
