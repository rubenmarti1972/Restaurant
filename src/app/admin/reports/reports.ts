import { Component, computed, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { OrdersService } from '../shared/orders.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  template: `
    <h1>Reportes</h1>
    <div class="cards">
      <div class="card"><h3>Ingresos</h3><div class="num">{{ revenue() | currency:'USD' }}</div></div>
      <div class="card"><h3>COGS</h3><div class="num">{{ cogs() | currency:'USD' }}</div></div>
      <div class="card"><h3>Beneficio</h3><div class="num">{{ profit() | currency:'USD' }}</div></div>
    </div>
    <p class="hint">* Calculado con datos locales de prueba.</p>
  `,
  styles: [`.cards{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}.card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px;box-shadow:0 4px 12px rgba(0,0,0,.06)}.card h3{margin:0 0 6px;color:var(--headline)}.num{font-size:26px;font-weight:900}.hint{opacity:.7;margin-top:10px}`]
})
export class ReportsComponent {
  ord = inject(OrdersService);
  revenue = computed(() => this.ord.orders().reduce((s,o)=> s + o.lines.reduce((a,l)=> a + l.price*l.qty, 0), 0));
  cogs    = computed(() => this.ord.orders().reduce((s,o)=> s + o.lines.reduce((a,l)=> a + (l.cost ?? 0)*l.qty, 0), 0));
  profit  = computed(() => this.revenue() - this.cogs());
}
