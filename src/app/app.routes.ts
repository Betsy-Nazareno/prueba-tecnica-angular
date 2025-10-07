import { Routes } from '@angular/router';
import { FormComponent } from './features/form/form.component';
import { HomeComponent } from './features/home/home.component';

export const routes: Routes = [
    {
        path:"",
        title: "Home",
        component: HomeComponent
    },
    {
        path:"form",
        title: "Form",
        component: FormComponent
    },
    {
        path:"form/:productId",
        title: "Form",
        component: FormComponent
    }
];
