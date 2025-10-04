import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { OrdersService } from '../shared/orders.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe],
  template: `
    <h1>Órdenes</h1>
    <table>
      <thead><tr><th>#</th><th>Fecha</th><th>Total</th></tr></thead>
      <tbody>
        <tr *ngFor="let o of svc.orders(); let i = index">
          <td>{{ i+1 }}</td>
          <td>{{ o.createdAt | date:'short' }}</td>
      
        </tr>
      </tbody>
    </table>
    <p class="hint">Puedes conectar esta vista a tu flujo de checkout para registrar ventas reales.</p>
  `,
  styles: [`table{width:100%;border-collapse:separate;border-spacing:0} th,td{padding:10px;border-bottom:1px solid var(--line) } .hint{opacity:.7}`]
})
export class OrdersComponent {
  svc = inject(OrdersService);
}
