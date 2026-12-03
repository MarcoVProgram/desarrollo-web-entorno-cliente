import { Service } from '@angular/core';
import { Iproduct } from '../interfaces/iproduct.interface';
import { v4 as uuidv4 } from 'uuid';
import { Ifilterproduct } from '../interfaces/ifilterproduct.interface';

@Service()
export class ProductService {
  private listaProductos: Iproduct[];
  private filtrosProducto: Ifilterproduct;

  constructor() {
    this.listaProductos = [];
    this.filtrosProducto = {
      name: undefined,
      pricemin: undefined,
      pricemax: undefined,
      category: undefined,
      active: undefined,
    };
    this.constructProducts();
  }

  constructProducts(): void {
    const url = 'http://localhost:8080/api/products';
    fetch(url)
      .then((response) => response.json())
      .then((datos) => {
        datos.forEach((element: any) => {
          let prod: Iproduct = element as Iproduct;
          this.listaProductos.push(prod);
        });
      });
  }

  // Nota: Se necesita refrescar porque al crear no se completa la lista de forma instantanea, y esa diferencia requiere de actualizar
  getProducts(): Iproduct[] {
    // Si no hay filtros, saltar comprobaciones
    if (
      this.filtrosProducto.name === undefined &&
      this.filtrosProducto.pricemax === undefined &&
      this.filtrosProducto.pricemin === undefined &&
      this.filtrosProducto.category === undefined &&
      this.filtrosProducto.active === undefined
    ) {
      return this.listaProductos;
    }
    let filtrado: Iproduct[] = [];
    this.listaProductos.forEach((product) => {
      // Comprobar por cada filtro
      // Es verdadero si el filtro no existe o si entra dentro del filtro
      let valid = [false, false, false, false, false];
      if (this.filtrosProducto.name !== undefined) {
        valid[0] = product.name.toLowerCase().includes(this.filtrosProducto.name.toLowerCase()) as boolean
      } else {
        valid[0] = true;
      }
      if (this.filtrosProducto.pricemax !== undefined) {
        valid[1] = (product.price as number) <= (this.filtrosProducto.pricemax as number) as boolean;
      } else {
        valid[1] = true;
      }
      if (this.filtrosProducto.pricemin !== undefined) {
        valid[2] = (product.price as number)>= (this.filtrosProducto.pricemin as number) as boolean;
      } else {
        valid[2] = true;
      }
      if (this.filtrosProducto.category !== undefined) {
        valid[3] = product.category.toLowerCase().includes(this.filtrosProducto.category.toLowerCase()) as boolean;
      } else {
        valid[3] = true;
      }
      if (this.filtrosProducto.active !== undefined) {
        valid[4] = ((product.active as boolean) == (this.filtrosProducto.active as boolean)) as boolean;
      } else {
        valid[4] = true;
      }
      if (valid[0] && valid[1] && valid[2] && valid[3] && valid[4]) {
        filtrado.push(product);
      }
    });
    console.log(filtrado);
    return filtrado;
    // TODO Tipado ignora filtros de producto, funciona en strings
  }

  actualizarFiltro(filtro: Ifilterproduct): void {
    filtro.name
      ? (this.filtrosProducto.name = filtro.name)
      : (this.filtrosProducto.name = undefined);
    filtro.pricemax
      ? (this.filtrosProducto.pricemax = filtro.pricemax)
      : (this.filtrosProducto.pricemax = undefined);
    filtro.pricemin
      ? (this.filtrosProducto.pricemin = filtro.pricemin)
      : (this.filtrosProducto.pricemin = undefined);
    filtro.category
      ? (this.filtrosProducto.category = filtro.category)
      : (this.filtrosProducto.category = undefined);
    filtro.active
      ? (this.filtrosProducto.active = filtro.active)
      : (this.filtrosProducto.active = undefined);
  }

  nuevoProducto(prod: Iproduct): void {
    if (!this.listaProductos.includes(prod) && prod != null) {
      prod.id = uuidv4();
      this.listaProductos.push(prod);
    }
  }

  borrarProducto(borrar: Iproduct): void {
    const index = this.listaProductos.findIndex((product) => product.id === borrar.id);
    if (index !== -1) {
      this.listaProductos.splice(index, 1);
    }
  }
}
