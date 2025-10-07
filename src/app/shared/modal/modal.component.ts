import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent {
  isOpen = input<boolean>(false);
  isOpenChange = output<boolean>()

  closeModal() {
    this.isOpenChange.emit(!this.isOpen()); 
  }
 
}
