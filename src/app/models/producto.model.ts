export interface Producto {
  idProducto: number;
  nombre: string;
  descripcion: string;
  precio: number;
  /**
   * Ruta de la imagen del producto, tal como la guarda el backend
   * (por ejemplo "assets/img/Espada1.png"), lista para usarse
   * directo en un <img [src]="producto.imagen">.
   */
  imagen: string;
  categoria: string;
}
