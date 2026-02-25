import { Injectable } from '@angular/core';

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
}

@Injectable({
  providedIn: 'root' 
})
export class ProductoService {
  private productos: Producto[] = [
    { id: 1, nombre: 'Ordenador Portátil', descripcion: 'Ideal para programar en Angular', precio: 999 },
    { id: 2, nombre: 'Ratón Inalámbrico', descripcion: 'Ratón ergonómico con batería de larga duración', precio: 25 }
  ];

  // To get all the products
  getProductos(): Producto[] {
    return this.productos;
  }

  // To get a product by ID
  getProducto(id: number): Producto | undefined {
    return this.productos.find(p => p.id === id);
  }

  // To add a new product
  agregarProducto(producto: Producto) {
    // We asign an automatic ID based on the last one
    const maxId = this.productos.length > 0 ? Math.max(...this.productos.map(p => p.id)) : 0;
    producto.id = maxId + 1;
    this.productos.push(producto);
  }

  // Actualiza un producto existente
  editarProducto(productoActualizado: Producto) {
    const index = this.productos.findIndex(p => p.id === productoActualizado.id);
    if (index !== -1) {
      this.productos[index] = productoActualizado;
    }
  }

  // Elimina un producto
  eliminarProducto(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
  }
}