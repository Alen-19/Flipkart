import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Product } from './pages/products/products';
import { Contact } from './pages/contact/contact';
import { ProductPage } from './pages/product-page/product-page';

export const routes: Routes = [
    {
        path: "",component:Home
    },
    {
        path:'products',component:Product
    },
    {
        path:'contact',component:Contact
    },
    {
        path:'product-page/:id',component:ProductPage
    }
];
