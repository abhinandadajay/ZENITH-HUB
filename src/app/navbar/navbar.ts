import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html'
})
export class Navbar {
  constructor(private cartService: CartService) {}
  
  get cartCount$() {
    return this.cartService.cartCount$;
  }
}