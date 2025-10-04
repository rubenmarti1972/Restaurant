import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-bebidas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bebidas.html',
  styleUrl: './bebidas.css'
})
export class BebidasComponent {
  constructor(public cart: CartService) {}
  items = [
  {
    "id": "cerveza-art",
    "name": "Cerveza artesanal",
    "price": 3.5,
    "desc": "Rubia o IPA.",
    "image": "https://images.unsplash.com/photo-1541557435984-1c79685a082b?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "vino-copa",
    "name": "Vino por copa",
    "price": 4.0,
    "desc": "Tinto o blanco.",
    "image": "https://images.unsplash.com/photo-1541542684-4a1c1a62b69b?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "jugo-maracuya",
    "name": "Jugo de maracuyá",
    "price": 2.5,
    "desc": "Natural, sin conservantes.",
    "image": "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "gaseosa",
    "name": "Gaseosa",
    "price": 1.5,
    "desc": "Variedades.",
    "image": "https://images.unsplash.com/photo-1613478223719-2c04567a3abb?q=80&w=1200&auto=format&fit=crop"
  }
] as any[];
  add(i: any) { this.cart.add({ id: i.id, name: i.name, price: i.price, image: i.image, description: i.desc, category: 'Bebidas' }); }
}
