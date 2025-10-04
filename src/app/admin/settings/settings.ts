import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Configuración</h1>
    <p>Usuario actual: <strong>{{ auth.currentUser()?.username }}</strong> ({{ auth.currentUser()?.role }})</p>
    <p>En producción, conecta autenticación JWT/OAuth y define roles/grupos.</p>
  `
})
export class SettingsComponent {
  auth = inject(AuthService);
}
