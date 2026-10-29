import Carrito from "./Carrito.js";

var productos = [];
var carrito;

// Actualizar el DOM
document.addEventListener("DOMContentLoaded", function () {

    // Fetch para obtener los datos del carrito desde el backend, host local: http://localhost:8080/api/carrito
    // No olvidar que el backend debe estar encendido para que esto funcione, desde IntelliJ
    fetch("http://localhost:8080/api/carrito")
        .then(response => response.json())
        .then(data => {
            carrito = new Carrito(data.currency, []); // Crear el carrito con la moneda y un array vacío de productos al iniciar

            // Guardar los productos obtenidos del backend en el array de productos
            data.products.forEach(product => {
                product.quantity = 0; // Inicializar la cantidad de cada producto en 0, para mostrarlo en el carrito
                productos.push(product);
            })
        })
        .catch(error => {
            console.error("Error al obtener los datos del carrito: ", error);
        })
        .finally(() => {
            renderProductos(); // Renderizar los productos en el DOM una vez cargados
            actualizarCarrito(); // Actualizar el carrito, vacio al inicio a excepción de la moneda, para mostrarlo en el DOM
        });
}
);

function renderProductos() {
    const tiendaPanel = document.getElementById("tienda_panel");
    tiendaPanel.appendChild(document.createElement("colgroup"));
    
    productos.forEach(product => {
        const row = document.createElement("tr"); // Crear una nueva fila para cada producto

        // Titulo
        const titulo = row.appendChild(document.createElement("td")); // Agregar el título del producto a la primera celda, dividido entre Titulo y SKU
        const grupoTitulo = document.createElement("div");
        titulo.appendChild(grupoTitulo);

        const nombreProd = document.createElement("h4"); // Se escribe el nombre del producto
        grupoTitulo.appendChild(nombreProd);
        nombreProd.textContent = product.title;

        const skuProd = document.createElement("p"); // Se escribe el SKU del producto
        grupoTitulo.appendChild(skuProd);
        skuProd.textContent = "Ref: " + product.sku; 

        // Cantidad
        const cantidad = row.appendChild(document.createElement("td")); // Crear una celda para la cantidad

        const grupoCantidad = document.createElement("div"); // Usando div para guardar los elementos
        cantidad.appendChild(grupoCantidad);
        

        // Precio y precio total
        const precio = row.appendChild(document.createElement("td"));
        precio.textContent = `${product.price} ${carrito.currency}`;

        const precioTotal = row.appendChild(document.createElement("td"));
        precioTotal.textContent = calcularTotal(product.price, product.quantity);

        // Crear botones para agregar y eliminar productos del carrito y su cantidad, importante ser en div para buena estructura
        const btnElim = document.createElement("button");
        btnElim.textContent = "−"; // Signo creado con ALT + 0150 (Numpad), para que sea un guion largo y no un signo de resta normal

        const btnAgregar = document.createElement("button");
        btnAgregar.textContent = "+";

        const cantidadInput = document.createElement("input");
        cantidadInput.type = "number";
        cantidadInput.value = product.quantity;
        cantidadInput.min = 0;

        cantidadInput.addEventListener("change", (e) => {
            const newQuantity = parseInt(e.target.value);
            if (newQuantity !== product.quantity) {
                if (isNaN(newQuantity) || newQuantity < 0) {
                    e.target.value = product.quantity; // Revertir al valor anterior si es inválido
                    return;
                }
                carrito.setProductQuantity(product, newQuantity);
                precioTotal.textContent = calcularTotal(product.price, product.quantity);
                actualizarCarrito();
            }
        });

        btnAgregar.addEventListener("click", (e) => {
            carrito.addProduct(product);
            cantidadInput.value = product.quantity;
            precioTotal.textContent = calcularTotal(product.price, product.quantity);
            actualizarCarrito();
        });

        btnElim.addEventListener("click", (e) => {
            carrito.removeProduct(product.sku);
            cantidadInput.value = product.quantity;
            precioTotal.textContent = calcularTotal(product.price, product.quantity);
            actualizarCarrito();
        });

        grupoCantidad.append(btnElim, cantidadInput, btnAgregar); // Agregar los botones y la cantidad al div de cantidad

        // Estilos
        grupoCantidad.classList.add("input-group", "input-group-sm", "quantity");
        cantidadInput.classList.add("form-control", "text-center"); 
        btnAgregar.classList.add("btn", "btn-link", "text-dark","text-decoration-none");
        btnElim.classList.add("btn", "btn-link", "text-dark","text-decoration-none");
        skuProd.classList.add("text-muted", "mb-0");
        precio.classList.add("unit-price");
        precioTotal.classList.add("unit-price");
        

        tiendaPanel.appendChild(row); // Agregar la fila al panel de la tienda una vez completada
    });
}

function calcularTotal(price, quantity) {
    return `${(price * quantity).toFixed(2)} ${carrito.currency}`;
}

function actualizarCarrito() {
    const carritoPanel = document.getElementById("carrito_resumen");
    const cantidadTotal = document.getElementById("carrito_total");

    let total = 0;

    carritoPanel.textContent = ""; // Destruye todos los hijos por textcontent, para que no se acumulen los productos en el carrito al actualizarlo
    
    carrito.carrito.forEach(product => {
        const row = document.createElement("li"); // Crear una nueva fila para cada producto en el carrito

        // Nombre del producto
        const nombreProd = document.createElement("span");
        nombreProd.textContent = product.title;
        row.appendChild(nombreProd);

        // Cantidad del producto
        if (product.quantity > 1) {
            const cantidadProd = document.createElement("span");
            cantidadProd.textContent = ` (x${product.quantity})`;
            nombreProd.appendChild(cantidadProd);
        }

        // Precio total del producto (precio unitario * cantidad)
        const precioProd = document.createElement("span");
        precioProd.textContent = calcularTotal(product.price, product.quantity);
        row.appendChild(precioProd);

        row.classList.add("d-flex", "justify-content-between", "align-items-center", "mb-2"); // Estilos para la fila del carrito, importante para separar
        nombreProd.classList.add("fw-bold", "text-muted"); // El estilo del nombre le diferencia del precio

        carritoPanel.appendChild(row); // Agregar la fila al panel del carrito una vez completada

        total += product.price * product.quantity;
    });

    cantidadTotal.textContent = `${total.toFixed(2)} ${carrito.currency}`; // Calculo total
}