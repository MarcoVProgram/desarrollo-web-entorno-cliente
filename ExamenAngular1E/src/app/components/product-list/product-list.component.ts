import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Iproduct } from '../../interfaces/iproduct.interface';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  imports: [ProductCardComponent],
  selector: 'app-product-list',
  styleUrl: './product-list.component.css',
  templateUrl: './product-list.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ProductListComponent {
  private coleccionProductos: Iproduct[];
  private serviceProducto: ProductService = inject(ProductService);
  constructor() {
    this.coleccionProductos = [];
    this.refrescar();
  }

  ngOnInit() {
    this.refrescar();
  }

  // función necesaria de hacer click para mostrar los elementos una vez ya creados
  refrescar():void {
    console.log("Se activa");
    this.coleccionProductos = this.serviceProducto.getProducts();
  }
}
