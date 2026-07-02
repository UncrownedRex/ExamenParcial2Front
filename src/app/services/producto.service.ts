import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  // Ajusta el puerto si tu backend corre en uno distinto.
  // Lo ideal a futuro es mover esto a environment.ts, pero por ahora
  // lo dejamos aquí para simplificar.
  private readonly urlBase = 'https://localhost:7098/api/Productos';

  constructor(private http: HttpClient) {}

  obtenerTodos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.urlBase}/ListaProductos`);
  }
}
