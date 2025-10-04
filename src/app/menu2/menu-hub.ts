import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu-hub',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './menu-hub.html',
  styleUrl: './menu-hub.css'
})
export class MenuHubComponent {}
