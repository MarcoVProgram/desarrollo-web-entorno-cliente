import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Ifilterproduct } from '../../interfaces/ifilterproduct.interface';

@Component({
  imports: [FormsModule],
  selector: 'app-product-filter',
  styleUrl: './product-filter.component.css',
  templateUrl: './product-filter.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ProductFilterComponent {

  private service: ProductService = inject(ProductService)
  protected filtrando: boolean;

  constructor() {
    this.filtrando = false;
  }

  aplicarFiltro(form: NgForm): void {
    let nuevoFiltro: Ifilterproduct = form.value as Ifilterproduct;
    if (nuevoFiltro.name?.trim() == '') {
      nuevoFiltro.name = undefined;
    }
    if (nuevoFiltro.pricemin == null) {
      nuevoFiltro.pricemin = undefined;
    }
    if (nuevoFiltro.pricemax == null) {
      nuevoFiltro.pricemax = undefined;
    }
    if (nuevoFiltro.category?.trim() == '') {
      nuevoFiltro.category = undefined;
    }
    if (nuevoFiltro.active == null) {
      nuevoFiltro.active = undefined;
    }

    console.log(nuevoFiltro);
    console.log(typeof nuevoFiltro.pricemax);
    console.log(typeof nuevoFiltro.active);

    this.service.actualizarFiltro(nuevoFiltro);
    this.filtrando = true;
    this.service.getProducts();
  }

  resetearFiltro() {
    let newFiltro: Ifilterproduct = {
      name: undefined,
      pricemin: undefined,
      pricemax: undefined,
      category: undefined,
      active: undefined,
    }
    this.service.actualizarFiltro(newFiltro);
    this.filtrando = false;
    this.service.getProducts();
  }
}
