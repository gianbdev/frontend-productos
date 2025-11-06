import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { ProductoService } from '../../../../shared/service/producto.service';
import { Producto } from '../../../../shared/model/producto';

@Component({
  selector: 'app-form-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-productos.component.html',
  styleUrl: './form-productos.component.scss'
})
export class FormProductosComponent {
  @Input() visible = false;
  @Input() producto: Producto = {
    productoId: 0,
    nombre: '',
    descripcion: '',
    cantidad: 0,
    precio: 0
  };
  @Output() onClose = new EventEmitter<void>();
  @Output() onSaved = new EventEmitter<void>(); // ← para refrescar el listado

  cargando = false;

  constructor(private productoService: ProductoService) { }

  cerrar() {
    this.onClose.emit();
  }

  guardar() {
    if (!this.producto.nombre || this.producto.cantidad < 0 || this.producto.precio < 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos incompletos',
        text: 'Por favor, completa los campos correctamente.',
        confirmButtonColor: '#007bff'
      });
      return;
    }

    this.cargando = true;
    const esNuevo = !this.producto.productoId;

    const peticion = esNuevo
      ? this.productoService.saveProducto(this.producto)
      : this.productoService.updateProducto(this.producto.productoId, this.producto);

    peticion.subscribe({
      next: (res) => {
        this.cargando = false;

        Swal.fire({
          icon: 'success',
          title: esNuevo ? 'Producto registrado' : 'Producto actualizado',
          text: 'Los cambios se han guardado correctamente.',
          timer: 2000,
          showConfirmButton: false
        });

        this.onSaved.emit(); // ← notifica al listado que debe recargar
        this.cerrar();
      },
      error: (err) => {
        this.cargando = false;
        console.error(err);

        Swal.fire({
          icon: 'error',
          title: 'Error al guardar',
          text: 'No se pudo guardar el producto. Inténtalo nuevamente.',
          confirmButtonColor: '#e53935'
        });
      }
    });
  }
}
