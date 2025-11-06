import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { HeaderComponent } from '../../../../common-component/header/header.component';
import { SidebarComponent } from '../../../../common-component/sidebar/sidebar.component';
import { Producto } from '../../../../shared/model/producto';
import { ProductoService } from '../../../../shared/service/producto.service';
import { FormsModule } from '@angular/forms';
import { FormProductosComponent } from '../form-productos/form-productos.component';
import { EditFormularioproductosComponent } from '../edit-formularioproductos/edit-formularioproductos.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-list-productos',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent, HeaderComponent, FormProductosComponent, EditFormularioproductosComponent],
  templateUrl: './list-productos.component.html',
  styleUrls: ['./list-productos.component.scss']
})
export class ListProductosComponent implements OnInit {
  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  filtro: string = '';
  cargando = true;
  menuAbierto: number | null = null;
  mostrarFormulario = false;
  mostrarEditar = false;
  productoSeleccionado: any = {};

  // Variables de paginación
  paginaActual = 1;
  filasPorPagina = 10;
  totalPaginas = 0;
  totalElementos = 0;

  constructor(private productoService: ProductoService) { }

  ngOnInit(): void {
    this.obtenerProductos();
  }

  toggleMenu(id: number) {
    this.menuAbierto = this.menuAbierto === id ? null : id;
  }

  obtenerProductos(): void {
    this.cargando = true;
    this.productoService.getAllProducto(this.paginaActual, this.filasPorPagina).subscribe({
      next: (data) => {
        this.productos = data.data || [];
        this.productosFiltrados = this.productos;
        this.totalElementos = data.totalElements;
        this.totalPaginas = data.totalPages;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar productos:', err);
        this.cargando = false;
      }
    });
  }

  cambiarPagina(nuevaPagina: number): void {
    if (nuevaPagina >= 1 && nuevaPagina <= this.totalPaginas) {
      this.paginaActual = nuevaPagina;
      this.obtenerProductos();
    }
  }

  onProductoGuardado() {
    this.obtenerProductos();
  }

  filtrar(): void {
    const term = this.filtro.toLowerCase().trim();
    if (!term) {
      this.obtenerProductos();
      return;
    }
    this.productoService.getAllProducto(1, this.totalElementos || 9999).subscribe({
      next: (data) => {
        const todos: Producto[] = data.data || [];
        this.productosFiltrados = todos.filter((p: Producto) =>
          p.nombre.toLowerCase().includes(term) ||
          (p.descripcion && p.descripcion.toLowerCase().includes(term))
        );
      },
      error: (err) => console.error('Error al filtrar:', err)
    });
  }

  abrirFormulario(p?: any) {
    this.productoSeleccionado = p ? { ...p } : {};
    this.mostrarFormulario = true;
  }

  editarProducto(producto: Producto) {
    this.productoSeleccionado = { ...producto };
    this.mostrarEditar = true;
  }

  cerrarFormulario() {
    this.mostrarFormulario = false;
  }

  eliminarProducto(productoId: number): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: '¡No podrás revertir esto!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.productoService.deleteProducto(productoId).subscribe({
          next: () => {
            this.productos = this.productos.filter(p => p.productoId !== productoId);
            this.productosFiltrados = this.productosFiltrados.filter(p => p.productoId !== productoId);

            Swal.fire({
              title: 'Eliminado',
              text: 'El producto ha sido eliminado correctamente.',
              icon: 'success',
              timer: 1500,
              showConfirmButton: false
            });
          },
          error: (err) => {
            console.error('Error al eliminar:', err);
            Swal.fire({
              title: 'Error',
              text: 'No se pudo eliminar el producto. Intenta nuevamente.',
              icon: 'error'
            });
          }
        });
      }
    });
  }

  @HostListener('document:click', ['$event'])
  cerrarMenu(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.menu-container')) {
      this.menuAbierto = null;
    }
  }
}