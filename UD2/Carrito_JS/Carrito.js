export default class Carrito {
    constructor(currency, carrito) {
        this.currency = currency;
        this.carrito = carrito;
    }

    addProduct(product) {
        const index = this.carrito.findIndex(p => p.sku === product.sku);
        if (index !== -1) {
            this.carrito[index].quantity += 1;
        } else {
            product.quantity = 1;
            this.carrito.push(product);
        }
    }

    removeProduct(sku) {
        const index = this.carrito.findIndex(p => p.sku === sku);
        if (index !== -1) {
            this.carrito[index].quantity -= 1;
            if (this.carrito[index].quantity <= 0) {
                this.carrito.splice(index, 1);
            }
        }
    }

    setProductQuantity(product, quantity) {
        const index = this.carrito.findIndex(p => p.sku === product.sku);
        if (index !== -1) {
            if (quantity <= 0) {
                this.carrito.splice(index, 1);
            } else {
                this.carrito[index].quantity = quantity;
            }
        } else {
            if (quantity > 0) {
                product.quantity = quantity;
                this.carrito.push(product);
            }
        }
    }
}