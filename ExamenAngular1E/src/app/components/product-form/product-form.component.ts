import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Iproduct } from '../../interfaces/iproduct.interface';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-product-form',
  styleUrl: './product-form.component.css',
  templateUrl: './product-form.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ProductFormComponent {
  protected prodForm: FormGroup;
  private productService: ProductService = inject(ProductService);

  constructor() {
    this.prodForm = new FormGroup({
      id: new FormControl('-1'),
      name: new FormControl(null, [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
      ]), // Nombre -> obligatorio, entre 2 y 50
      description: new FormControl(null, [Validators.required, Validators.pattern(/^\w/i)]), // Descripcion -> obligatorio, 1 caracter minimo sin espacios al principio
      price: new FormControl(null, [Validators.required, Validators.min(0)]), // Precio -> obligatorio, no negativo
      category: new FormControl(null, [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(15),
      ]), // Categoria -> obligatorio, entre 2 y 15 caracteres
      image: new FormControl(null, [Validators.required]), // Imagen -> obligatorio
      active: new FormControl(true, [Validators.required]), // Activo -> obligatorio
    });
  }

  getDataForm() {
    let prod: Iproduct = this.prodForm.value;
    this.productService.nuevoProducto(prod);
    this.prodForm.reset();
    this.prodForm.get('active')?.setValue(true);
  }

  checkControl(formControlName: string, validator: string): boolean | undefined {
    return (
      this.prodForm.get(formControlName)?.hasError(validator) &&
      this.prodForm.get(formControlName)?.touched
    );
  }
}
