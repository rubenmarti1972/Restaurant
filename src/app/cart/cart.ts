import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  selector: 'app-cart',
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent {
  cart = inject(CartService);
  inc(id: string) {
    const line = this.cart.lines().find(l => l.item.id === id);
    if (line) this.cart.add(line.item, 1);
  }
  dec(id: string) { this.cart.dec(id); }
  remove(id: string) { this.cart.remove(id); }
}
