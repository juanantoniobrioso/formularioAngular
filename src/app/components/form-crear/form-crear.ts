import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { Router } from '@angular/router'; 
import { ProductoService } from '../../services/producto';
import { Producto } from '../../models/producto';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-form-crear',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './form-crear.html',
  styleUrl: './form-crear.css'
})
export class FormCrear {
  // We make an empty product to edit it
  nuevoProducto: Producto = {
    id: 0,
    nombre: '',
    precio: 0,
    descripcion: ''
  };

  constructor(
    private productoService: ProductoService,
    private router: Router
  ) {}

  guardarProducto() {
    this.productoService.agregarProducto(this.nuevoProducto);
    // After saving, we will be redirected to the product list
    this.router.navigate(['/listado']);
  }
}
