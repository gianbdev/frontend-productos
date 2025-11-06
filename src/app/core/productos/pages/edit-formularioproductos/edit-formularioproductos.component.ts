import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Producto } from '../../../../shared/model/producto';
import { ProductoService } from '../../../../shared/service/producto.service';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-formularioproductos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-formularioproductos.component.html',
  styleUrl: './edit-formularioproductos.component.scss'
})
export class EditFormularioproductosComponent {
  @Input() visible = false;
  @Input() producto: Producto = { productoId: 0, nombre: '', descripcion: '', cantidad: 0, precio: 0 };
  @Output() onClose = new EventEmitter<void>();
  @Output() onUpdated = new EventEmitter<void>();

  cargando = false;

  constructor(private productoService: ProductoService) { }

  cerrar() {
    this.onClose.emit();
  }

  actualizar() {
    if (!this.producto.productoId) return;

    this.cargando = true;

    this.productoService.updateProducto(this.producto.productoId, this.producto).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: '¡Producto actualizado!',
          text: `${this.producto.nombre} se actualizó correctamente.`,
          timer: 1500,
          showConfirmButton: false
        });
        this.cargando = false;
        this.onUpdated.emit();
        this.cerrar();
      },
      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Ocurrió un error al actualizar el producto.'
        });
        console.error(err);
        this.cargando = false;
      }
    });
  }
}
