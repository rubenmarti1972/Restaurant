import { Injectable, signal } from '@angular/core';

export type OrderLine = { itemId?: string; name: string; qty: number; price: number; cost?: number };
export type Order = { id: string; createdAt: string; lines: OrderLine[] };

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private key = 'dc_orders';
  orders = signal<Order[]>(this.load());

  private load(): Order[] {
    try {
      const raw = localStorage.getItem(this.key);
      if (!raw) return this.seed();
      return JSON.parse(raw) as Order[];
    } catch { return []; }
  }
  private persist(){ localStorage.setItem(this.key, JSON.stringify(this.orders())); }

  private seed(): Order[] {
    const o: Order = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      lines: [
        { name: 'Cachapa clásica', qty: 3, price: 6.5, cost: 2.1 },
        { name: 'Jugo de papelón', qty: 2, price: 2.0, cost: 0.5 },
      ]
    };
    localStorage.setItem(this.key, JSON.stringify([o]));
    return [o];
  }

  record(order: Order){
    const list = [order, ...this.orders()];
    this.orders.set(list);
    this.persist();
  }
}
