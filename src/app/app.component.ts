import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CabeceraComponent } from './cabecera/cabecera.component';
import { BuscadorComponent } from './buscador/buscador.component';
import { ListadoProductosComponent } from './listado-productos/listado-productos.component';
import { Producto } from './models/producto.model';
import { ProductoService } from './services/producto.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CabeceraComponent, BuscadorComponent, ListadoProductosComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  productosOriginales: Producto[] = [];
  productosFiltrados: Producto[] = [];
  categoriasDisponibles: string[] = ['Todas'];

  cargando = true;
  error = false;

  private terminoActual = '';
  private categoriaActual = 'Todas';

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.productoService.obtenerTodos().subscribe({
      next: (productos) => {
        this.productosOriginales = productos;
        this.productosFiltrados = productos;

        // Las categorías de los botones salen de los productos reales,
        // así siempre coinciden con lo que manda el backend.
        const categoriasUnicas = Array.from(
          new Set(productos.map((p) => p.categoria))
        );
        this.categoriasDisponibles = ['Todas', ...categoriasUnicas];

        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al obtener productos del API:', err);
        this.error = true;
        this.cargando = false;
      }
    });
  }

  onBusquedaCambio(termino: string): void {
    this.terminoActual = termino;
    this.aplicarFiltros();
  }

  onCategoriaCambio(categoria: string): void {
    this.categoriaActual = categoria;
    this.aplicarFiltros();
  }

  private aplicarFiltros(): void {
    this.productosFiltrados = this.productosOriginales.filter((producto) => {
      const coincideNombre = producto.nombre
        .toLowerCase()
        .includes(this.terminoActual);
      const coincideCategoria =
        this.categoriaActual === 'Todas' ||
        producto.categoria === this.categoriaActual;
      return coincideNombre && coincideCategoria;
    });
  }
}
