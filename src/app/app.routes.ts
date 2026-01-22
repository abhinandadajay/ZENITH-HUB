import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Product } from './product/product';
import { Cart } from './cart/cart';

export const routes: Routes = [
    {path: 'home', component: Home},
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'about', component: About},
    {path: 'contact', component: Contact},
    {path: 'product', component: Product},
    {path: 'cart', component: Cart}
];
