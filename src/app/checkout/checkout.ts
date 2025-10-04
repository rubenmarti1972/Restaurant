import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  selector: 'app-checkout',
  imports: [CommonModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class CheckoutComponent {
  cart = inject(CartService);
  placing = false;
  placed = false;
  orderId = '';

  placeOrder() {
    this.placing = true;
    setTimeout(() => {
      this.orderId = 'ORD-' + Math.floor(Math.random()*90000+10000);
      this.placing = false;
      this.placed = true;
      this.cart.clear();
    }, 800);
  }
}
