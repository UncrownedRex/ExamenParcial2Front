import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Producto } from '../models/producto.model';

@Component({
  selector: 'app-listado-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listado-productos.component.html',
  styleUrl: './listado-productos.component.css'
})
export class ListadoProductosComponent {
  @Input() productos: Producto[] = [];
}
