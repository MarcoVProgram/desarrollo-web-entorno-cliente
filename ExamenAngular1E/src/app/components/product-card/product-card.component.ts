import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { Iproduct } from '../../interfaces/iproduct.interface';
import { ProductService } from '../../services/product.service';

@Component({
  imports: [],
  selector: 'app-product-card',
  styleUrl: './product-card.component.css',
  templateUrl: './product-card.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ProductCardComponent {
  @Input() miProducto!: Iproduct;
  protected prodService = inject(ProductService);

  deleteProducto(producto: Iproduct) {
    this.prodService.borrarProducto(producto);
  }
}
