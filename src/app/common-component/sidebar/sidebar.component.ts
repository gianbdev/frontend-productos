import { Component } from '@angular/core';
import { routes } from '../../app.routes';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
   menuItems = [
    { icon: '📦', label: 'Productos', route: '/productos' },
    { icon: '🧰', label: 'Materiales', route: '/materiales' },
    { icon: '👥', label: 'Usuarios', route: '/usuarios' },
    { icon: '📊', label: 'Reportes', route: '/reportes' },
    { icon: '⚙️', label: 'Configuración', route: '/config' },
  ];
}
