import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router'; 
import { ProductoService } from '../../services/producto';
import { Producto } from '../../models/producto';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-form-editar',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule
  ],
  templateUrl: './form-editar.html',
  styleUrl: './form-editar.css'
})
export class FormEditar implements OnInit {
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
        this.producto = { ...productoEncontrado };
      } else {
        this.router.navigate(['/listado']);
      }
    }
  }

  guardarCambios() {
    this.productoService.editarProducto(this.producto);
    this.router.navigate(['/listado']);
  }
}