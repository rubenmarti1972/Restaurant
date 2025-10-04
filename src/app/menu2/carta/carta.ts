import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-carta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carta.html',
  styleUrl: './carta.css'
})
export class CartaComponent {
  constructor(public cart: CartService) {}
  items = [
  {
    "id": "cachapa-clasica",
    "name": "Cachapa clásica",
    "price": 6.0,
    "desc": "De maíz tierno con queso de mano.",
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "arepa-reina",
    "name": "Arepa Reina Pepiada",
    "price": 7.5,
    "desc": "Pollo, aguacate y mayo-limón.",
    "image": "https://images.unsplash.com/photo-1604908812831-066f3f2f1f2e?q=80&w=1200&auto=format&fit=crop",
    "sizes": [
      {
        "name": "S",
        "price": 7.5
      },
      {
        "name": "M",
        "price": 8.5
      },
      {
        "name": "L",
        "price": 9.5
      }
    ]
  },
  {
    "id": "arepa-dominó",
    "name": "Arepa Dominó",
    "price": 6.5,
    "desc": "Caraotas negras y queso blanco.",
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "empanada-maiz",
    "name": "Empanada de maíz (queso)",
    "price": 3.5,
    "desc": "Crujiente y dorada.",
    "image": "https://images.unsplash.com/photo-1615485737656-6dfeb2dbb4a6?q=80&w=1200&auto=format&fit=crop",
    "sizes": [
      {
        "name": "Unid.",
        "price": 3.5
      },
      {
        "name": "3x",
        "price": 9.5
      }
    ]
  },
  {
    "id": "chicharrones",
    "name": "Chicharrones",
    "price": 8.0,
    "desc": "Porción de crujiente de cerdo.",
    "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop"
  },
  {
    "id": "hamburguesa-maiz",
    "name": "Hamburguesa pan de maíz",
    "price": 9.9,
    "desc": "Carne, queso, tomate, salsa de la casa.",
    "image": "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
    "sizes": [
      {
        "name": "Sencilla",
        "price": 9.9
      },
      {
        "name": "Doble",
        "price": 12.5
      }
    ]
  },
  {
    "id": "picada-mixta",
    "name": "Picada mixta",
    "price": 14.0,
    "desc": "Para compartir (chorizo, yuca, chicharrón).",
    "image": "https://images.unsplash.com/photo-1604908554033-1f2a821b8db7?q=80&w=1200&auto=format&fit=crop",
    "sizes": [
      {
        "name": "2p",
        "price": 14.0
      },
      {
        "name": "4p",
        "price": 24.0
      }
    ]
  }
] as any[];
  add(i: any) { this.cart.add({ id: i.id, name: i.name, price: i.price, image: i.image, description: i.desc, category: 'Carta' }); }
}
