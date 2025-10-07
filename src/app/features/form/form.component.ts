import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../core/models/products.model';
import { ProductsService } from '../../core/services/product.service';
import { formatIsoStringToDate } from '../../core/utils/formatDates';
import { getErrorMessage } from '../../core/utils/messageValidator';
import { dateInFutureValidator, oneYearAfterValidator, validateId } from '../../core/utils/validators';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent implements OnInit {
  router = inject(Router)
  route= inject(ActivatedRoute)
  http = inject(HttpClient)
  productsService = inject(ProductsService)
  apiError = signal("")
  isLoading = signal(false)
  isFetchingProduct = signal(false)
  productId=signal('')

  productForm = new FormGroup({
    id: new FormControl("", {
      validators:[
        Validators.required, 
        Validators.minLength(3), 
        Validators.maxLength(10)
      ],
      asyncValidators:[
        validateId(this.http)
      ]
    }),
    name: new FormControl("", {
      validators:[
        Validators.required, 
        Validators.minLength(5), 
        Validators.maxLength(100)
      ]
    }),
    description: new FormControl("", {
      validators:[
        Validators.required, 
        Validators.minLength(10), 
        Validators.maxLength(200)
      ]
    }),
    logo: new FormControl("", {
      validators:[
        Validators.required
      ]}),
    date_release: new FormControl("", {
      validators:[
        Validators.required, 
        dateInFutureValidator()
      ]
    }),
    date_revision: new FormControl("",  {
      validators:[
        Validators.required
      ]
    })
  },
  {
    validators: [oneYearAfterValidator('date_release', 'date_revision')]
  })

  
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('productId');
    if (!id) return

    this.isFetchingProduct.set(true)
    this.productId.set(id)
    this.productForm.controls.id.disable()
    this.productsService.getProductById(id)
      .subscribe({
        next:(data=>{
          this.productForm.patchValue({
            id: data.id,
            name: data.name,
            description: data.description,
            logo: data.logo,
            date_release: formatIsoStringToDate(data.date_release),
            date_revision: formatIsoStringToDate(data.date_revision)
          });
        }),
        error:(e=>{
          this.apiError.set(e.message)
        }),
        complete:()=>{
          this.isFetchingProduct.set(false)
        }
      })
    
  }



  restart(){
    this.productForm.reset();
  }
  
  isInvalidField(field: keyof typeof this.productForm.controls){    
    const control =this.productForm.controls[field]
    return (control.touched && control.errors)
  }
  
  yearsAreInvalid(){
    return this.productForm.errors?.['notOneYearAfter']
  }

  getYearsErrorMessage(){
    if(this.productForm.errors){
      return getErrorMessage(this.productForm.errors)
    }
    return ""
  }

  getFormErrorMessage(field:string){
    const control = this.productForm.get(field);
    if (!control || !control.errors) return '';

    const errors = control.errors;

    return getErrorMessage(errors) 
  }


  onSubmit(){
    console.log(this.productForm.invalid)
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
    } 
    else if(this.productForm.valid){
      console.log("a")
      this.isLoading.set(true)      
      const {id, name, description, logo, date_release, date_revision} = this.productForm.controls
      const product: Product ={
        id: id.value!,
        name: name.value!,
        description: description.value!,
        logo: logo.value!,
        date_release: new Date(date_release.value!),
        date_revision: new Date(date_revision.value!)
      }
      
       const request$ = this.productId()
       ? this.productsService.updateProduct(product)
       : this.productsService.addProduct(product);

      request$.subscribe({
        error:(e=>{
          this.apiError.set(e.message)
        }),
        complete:()=>{
          this.isLoading.set(false)
          this.productForm.reset()
          this.router.navigate(["/"])
        }
      })
      
    }
  }

}
