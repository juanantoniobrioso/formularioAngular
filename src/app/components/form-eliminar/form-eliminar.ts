import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductoService } from '../../services/producto';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-form-eliminar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './form-eliminar.html',
  styleUrl: './form-eliminar.css'
})
export class FormEliminar implements OnInit {
  producto: Producto = { id: 0, nombre: '', precio: 0, descripcion: '' };

  constructor(
    private productoService: ProductoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    
    if (idParam) {
      const id = Number(idParam);
      const productoEncontrado = this.productoService.getProducto(id);
      
      if (productoEncontrado) {
        this.producto = productoEncontrado;
      } else {
        this.router.navigate(['/listado']);
      }
    }
  }

  // This calls the service and goes back to the list
  confirmarEliminacion() {
    this.productoService.eliminarProducto(this.producto.id);
    this.router.navigate(['/listado']);
  }

  // If the user dont want to eliminate the product anymore
  cancelar() {
    this.router.navigate(['/listado']);
  }
}