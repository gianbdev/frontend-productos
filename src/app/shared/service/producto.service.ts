import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Producto } from '../model/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private baseUrl = `${environment.apiURL}/Productos`;

  constructor(private http: HttpClient) {}

   /**
   * Obtener todos los productos sin paginación
   */
  getProductoList(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.baseUrl}/GetProductoList`);
  }

  /**
   * Obtener productos paginados
   */
  getAllProducto(page: number = 1, rows: number = 10): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/GetAllProducto?Page=${page}&Rows=${rows}`);
  }

  /**
   * Obtener un producto por su ID
   */
  getProductoById(productoId: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.baseUrl}/GetProductoById/${productoId}`);
  }

  /**
   * Crear un nuevo producto
   */
  saveProducto(producto: Omit<Producto, 'productoId'>): Observable<any> {
    return this.http.post(`${this.baseUrl}/SaveProducto`, producto);
  }

  /**
   * Actualizar un producto existente
   */
  updateProducto(productoId: number, producto: Partial<Producto>): Observable<any> {
    return this.http.put(`${this.baseUrl}/UpdateProducto/${productoId}`, producto);
  }

  /**
   * Eliminar un producto
   */
  deleteProducto(productoId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/DeleteProducto/${productoId}`);
  }
}
