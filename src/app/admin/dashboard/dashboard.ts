import { Component, computed, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { InventoryService } from '../shared/inventory.service';
import { OrdersService } from '../shared/orders.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {
  inv = inject(InventoryService);
  ord = inject(OrdersService);

  totalItems = computed(() => this.inv.items().length);
  lowStock = computed(() => this.inv.items().filter(i => i.stock <= i.minStock).length);


  revenue = computed(() => this.ord.orders().reduce((s,o)=> s + o.lines.reduce((a,l)=> a + l.price*l.qty, 0), 0));
  cogs    = computed(() => this.ord.orders().reduce((s,o)=> s + o.lines.reduce((a,l)=> a + (l.cost ?? 0)*l.qty, 0), 0));
  profit  = computed(() => this.revenue() - this.cogs());
}

