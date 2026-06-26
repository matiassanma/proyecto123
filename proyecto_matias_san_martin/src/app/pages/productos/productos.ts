import { Component } from '@angular/core';
import { Producto } from '../../models/producto/producto';

@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class ProductosComponent {

  productos: any[] = [
    {
      id: 1,
      nombre: 'Camiseta Oficial',
      precio: 35000,
      descripcion: 'Temporada 2026',
      imagen: 'remera.jpg'
    },
    {
      id: 2,
      nombre: 'Gorra Albinegra',
      precio: 15000,
      descripcion: 'Edición Oficial',
      imagen: 'gorra.jpg'
    },
    {
      id: 3,
      nombre: 'Accesorios Oficial',
      precio: 12000,
      descripcion: 'Colores del club',
      imagen: 'cipo.jpg'
    },
    {
      id: 4,
      nombre: 'Conjunto Cipolletti',
      precio: 20000,
      descripcion: 'Colores del club',
      imagen: 'conjunto.jpg'
    },
    {
      id: 5,
      nombre: 'Banderín',
      precio: 5000,
      descripcion: 'Colores del club',
      imagen: 'banderin.webp',
      disponible: true
    },
    {
      id: 6,
      nombre: 'Suplente',
      precio: 30000,
      descripcion: 'Colores del club',
      imagen: 'suplente.jpg'
    }
  ];

  onAgregar(producto: any) {

    if (producto.id === 5) {
      producto.disponible = false;
    } else {
      alert(producto.nombre + ' agregado al carrito');
    }

  }

}
