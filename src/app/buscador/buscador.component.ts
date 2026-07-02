import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscador.component.html',
  styleUrl: './buscador.component.css'
})
export class BuscadorComponent {
  terminoBusqueda = '';
  categoriaSeleccionada = 'Todas';

  // Ahora las categorías llegan desde el componente padre (app.component),
  // calculadas a partir de los productos reales que trae el API.
  // Así nunca se desincronizan aunque cambies el seed en el backend.
  @Input() categorias: string[] = ['Todas'];

  @Output() busquedaCambio = new EventEmitter<string>();
  @Output() categoriaCambio = new EventEmitter<string>();

  onBusquedaInput(): void {
    // Se emite en cada tecleo para lograr el filtrado tipo "match" en vivo
    this.busquedaCambio.emit(this.terminoBusqueda.trim().toLowerCase());
  }

  seleccionarCategoria(categoria: string): void {
    this.categoriaSeleccionada = categoria;
    this.categoriaCambio.emit(categoria);
  }
}
