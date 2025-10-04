import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService, MenuItem } from '../services/cart.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class MenuComponent {
  cart = inject(CartService);

  items: MenuItem[] = [
    { id: 'mx1', name: 'Arepa Reina Pepiada', price: 18, category: 'Arepas', image: 'https://picsum.photos/seed/arepa/400/260', description: 'Pollo, aguacate y mayo-limón.' },
    { id: 'mx2', name: 'Pabellón Criollo', price: 26, category: 'Platos', image: 'https://picsum.photos/seed/pabellon/400/260', description: 'Carne mechada, caraotas, arroz, tajadas.' },
    { id: 'mx3', name: 'Cachapa con queso', price: 15, category: 'Cachapas', image: 'https://picsum.photos/seed/cachapa/400/260', description: 'Maíz tierno y queso de mano.' },
    { id: 'mx4', name: 'Papelón con limón', price: 6, category: 'Bebidas', image: 'https://picsum.photos/seed/papelon/400/260', description: 'Refrescante y tradicional.' },
  ];

  add(i: MenuItem) { this.cart.add(i); }
}
