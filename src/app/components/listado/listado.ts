
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { ProductoService, Producto } from '../../services/producto';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, RouterLink],
  templateUrl: './listado.html',
  styleUrl: './listado.css'
})
export class Listado implements OnInit {
  // We inject the service
  private productoService = inject(ProductoService);
  
  columnasAMostrar: string[] = ['id', 'nombre', 'descripcion', 'precio', 'acciones'];
  fuenteDatos: Producto[] = [];

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    // We use ... to make a copy of the array so the table can detect the changes
    this.fuenteDatos = [...this.productoService.getProductos()];
  }

  eliminarProducto(id: number) {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      this.productoService.eliminarProducto(id);
      this.cargarDatos();
    }
  }
}