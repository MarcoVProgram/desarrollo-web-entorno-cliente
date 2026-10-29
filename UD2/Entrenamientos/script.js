const p0 = document.getElementById('boton0');
const p1 = document.getElementById('boton1');
const p2 = document.getElementById('boton2');
const p3 = document.getElementById('boton3');
const p4 = document.getElementById('boton4');
const p5 = document.getElementById('boton5');
const p6 = document.getElementById('boton6');
const p7 = document.getElementById('boton7');
const p8 = document.getElementById('boton8');
const p9 = document.getElementById('boton9');
const p10 = document.getElementById('boton10');
const p11 = document.getElementById('boton11');
const p12 = document.getElementById('boton12');
const p13 = document.getElementById('boton13');
const p14 = document.getElementById('boton14');
const p15 = document.getElementById('boton15');

const resultado = document.getElementById('mensaje');

const ISNUMBER = /^\d+$/;

p0.addEventListener('click', () => {
    limpiarPantalla();
});

function limpiarPantalla() {
    resultado.textContent = 'Presiona el botón para aplicar un cambio.';
}


/* Primeros Ejercicios */
p1.addEventListener('click', () => {
    let nota = window.prompt('Introduce una nota a calificar, entre 0 y 10:');

    if (!ISNUMBER.test(nota)) {
        resultado.textContent = 'La nota introducida no es un numero. Debe ser un número entre 0 y 10.';
        return;
    }

    nota = parseInt(nota);
    if (nota < 0 || nota > 10) {
        resultado.textContent = 'La nota introducida no es válida. Debe estar entre 0 y 10.';
        return;
    }

    else {
        switch (true) {
            case nota >= 0 && nota < 3:
                resultado.textContent = 'La nota introducida es muy deficiente.';
                break;
            case nota >= 3 && nota < 5:
                resultado.textContent = 'La nota introducida es insuficiente.';
                break;
            case nota >= 5 && nota < 6:
                resultado.textContent = 'La nota introducida es bien.';
                break;
            case nota >= 6 && nota < 9:
                resultado.textContent = 'La nota introducida es notable.';
                break;
            case nota >= 9 && nota <= 10:
                resultado.textContent = 'La nota introducida es sobresaliente.';
                break;
        }
        return;
    }
});

p2.addEventListener('click', () => {
    let hora = window.prompt('Introduce una hora del día (0-23):');
    if (!ISNUMBER.test(hora) || hora < 0 || hora > 23) {
        resultado.textContent = 'La hora introducida no es un número. Debe ser un número entre 0 y 23.';
        return;
    }
    let minuto = window.prompt('Introduce un minuto del día (0-59):');
    if (!ISNUMBER.test(minuto) || minuto < 0 || minuto > 59) {
        resultado.textContent = 'El minuto introducido no es un número. Debe ser un número entre 0 y 59.';
        return;
    }
    let segundo = window.prompt('Introduce un segundo del día (0-59):');
    if (!ISNUMBER.test(segundo) || segundo < 0 || segundo > 59) {
        resultado.textContent = 'El segundo introducido no es un número. Debe ser un número entre 0 y 59.';
        return;
    }

    segundo = parseInt(segundo);
    minuto = parseInt(minuto);
    hora = parseInt(hora);

    function ajustarZeros(num) {
        return num < 10 ? '0' + num : num;
    }

    resultado.textContent = `La hora introducida es ${ajustarZeros(hora)}:${ajustarZeros(minuto)}:${ajustarZeros(segundo)}. `;

    if (segundo === 59) {
        segundo = 0;
        if (minuto === 59) {
            minuto = 0;
            if (hora === 23) {
                hora = 0;
            } else {
                hora++;
            }
        } else {
            minuto++;
        }
        return resultado.textContent += `La hora siguiente es ${ajustarZeros(hora)}:${ajustarZeros(minuto)}:${ajustarZeros(segundo)}.`;
    }
    return resultado.textContent += `La hora siguiente es ${ajustarZeros(hora)}:${ajustarZeros(minuto)}:${ajustarZeros(segundo + 1)}.`;
});

p3.addEventListener('click', () => {
    resultado.textContent = 'Escoge un botón para jugar a piedra, papel o tijera. Piedra aplasta a Tijera, Papel envuelve a Piedra, y Tijeras cortan papel.';
    resultado.appendChild(document.createElement('div'));
    resultado.firstElementChild.appendChild(document.createElement('button')).textContent = 'Piedra (🪨)';
    resultado.firstElementChild.appendChild(document.createElement('button')).textContent = 'Papel (📄)';
    resultado.firstElementChild.appendChild(document.createElement('button')).textContent = 'Tijera (✂️)';

    for (let i = 0; i < resultado.firstElementChild.children.length; i++) {
        resultado.firstElementChild.children[i].addEventListener('click', () => {
            const eleccionUsuario = event.target.textContent;
            const opciones = ['Piedra (🪨)', 'Papel (📄)', 'Tijera (✂️)'];
            const eleccionComputadora = opciones[Math.floor(Math.random() * opciones.length)];
            const ganador = determinarGanador(eleccionUsuario, eleccionComputadora);
            resultado.textContent = `Usuario: ${eleccionUsuario}, Computadora: ${eleccionComputadora}. `;
            resultado.textContent += ganador === 'Empate' ? '¡Es un empate!' : `¡${ganador} gana!`;
        });
    }

    function determinarGanador(usuario, computadora) {
        if (usuario === computadora) {
            return 'Empate';
        } else if ((usuario === 'Piedra (🪨)' && computadora === 'Tijera (✂️)') ||
            (usuario === 'Papel (📄)' && computadora === 'Piedra (🪨)') ||
            (usuario === 'Tijera (✂️)' && computadora === 'Papel (📄)')) {
            return 'Usuario';
        } else {
            return 'Computadora';
        }
    }
});

p4.addEventListener('click', () => {
    let coleccion = [];
    for (let i = 0; i < 100; i++) {
        coleccion.push(Math.random());
    }

    let numero = window.prompt('Se ha creado un array. Introduce un número entre 0 y 1:');
    if (!(numero < 1 && numero > 0)) {
        resultado.textContent = 'El número introducido no es un número. Debe ser un número entre 0 y 1.';
        return;
    }

    numero = parseFloat(numero);

    resultado.textContent = `Hay en ${valoresSuperiores(coleccion, numero)} numeros mayores o iguales al ${numero}`;

    function valoresSuperiores(arr, numero) {
        return arr.filter(valor => valor > numero).length;
    }
});

p5.addEventListener('click', () => {
    resultado.textContent = 'Resultados de nuestro array:';
    let coleccion = [];
    for (let i = 0; i < 100; i++) {
        coleccion.push(Math.floor(Math.random() * 100 + 1) / 10);
    }

    let suma = Math.round(coleccion.reduce(function (total, num) { return total + num; }) * 10) / 10;
    let media = Math.round(suma * 10 / coleccion.length) / 10;
    let sorted = coleccion.sort((a, b) => a - b);
    let mediana = sorted[Math.floor(coleccion.length / 2)];
    let maximo = sorted[coleccion.length - 1];
    let minimo = sorted[0];

    resultado.appendChild(document.createElement('p')).textContent = `Media: ${media}`;
    resultado.appendChild(document.createElement('p')).textContent += `Mediana: ${mediana}`;
    resultado.appendChild(document.createElement('p')).textContent += `Suma: ${suma}`;
    resultado.appendChild(document.createElement('p')).textContent += `Minimo: ${minimo}`;
    resultado.appendChild(document.createElement('p')).textContent += `Maximo: ${maximo}`;
});


/* Segundos Ejercicios */
p6.addEventListener('click', () => {
    resultado.textContent = 'Escoge un botón para jugar a piedra, papel o tijera. Piedra rompe a Tijera y aplasta a Lagarto, Papel envuelve a Piedra y despite a Spock, Spock desintegra a Piedra y vaporiza a Tijeras, Lagarto envenena a Spock y se come a Papel y Tijeras cortan a Papel y decapitan a Lagarto.';
    const opciones = ['Piedra (🪨)', 'Papel (📄)', 'Tijera (✂️)', 'Lagarto (🦎)', 'Spock (🖖)'];
    resultado.appendChild(document.createElement('div'));
    opciones.forEach(element => {
        resultado.firstElementChild.appendChild(document.createElement('button')).textContent = element;
    });

    for (let i = 0; i < resultado.firstElementChild.children.length; i++) {
        resultado.firstElementChild.children[i].addEventListener('click', () => {
            const eleccionUsuario = event.target.textContent;
            const eleccionComputadora = opciones[Math.floor(Math.random() * opciones.length)];
            const ganador = determinarGanador(eleccionUsuario, eleccionComputadora);
            resultado.textContent = `Usuario: ${eleccionUsuario}, Computadora: ${eleccionComputadora}. `;
            resultado.textContent += ganador === 'Empate' ? '¡Es un empate!' : `¡Has ${ganador}!`;
        });
    }

    function determinarGanador(usuario, computadora) {
        if (usuario === computadora) {
            return 'Empate';
        } else if ((usuario === 'Piedra (🪨)' && (computadora === 'Tijera (✂️)' || computadora === 'Lagarto (🦎)')) ||
            (usuario === 'Papel (📄)' && (computadora === 'Piedra (🪨)' || computadora === 'Spock (🖖)')) ||
            (usuario === 'Tijera (✂️)' && (computadora === 'Papel (📄)' || computadora === 'Lagarto (🦎)')) ||
            (usuario === 'Lagarto (🦎)' && (computadora === 'Papel (📄)' || computadora === 'Spock (🖖)')) ||
            (usuario === 'Spock (🖖)' && (computadora === 'Piedra (🪨)' || computadora === 'Tijera (✂️)'))) {
            return 'Ganado 🏆';
        } else {
            return 'Perdido 😔';
        }
    }
});

p7.addEventListener('click', () => {
    resultado.textContent = 'Resultados de nuestro array:';
    let coleccion = [];
    for (let i = 0; i < 100; i++) {
        coleccion.push(Math.floor(Math.random() * 100 + 1) / 10);
    }

    let suma = Math.round(coleccion.reduce(function (total, num) { return total + num; }) * 10) / 10;
    let media = Math.round(suma * 10 / coleccion.length) / 10;
    let sorted = coleccion.sort((a, b) => a - b);
    let mediana = sorted[Math.floor(coleccion.length / 2)];
    let maximo = sorted[coleccion.length - 1];
    let minimo = sorted[0];
    let repetidos = frecuente(coleccion);

    function frecuente(col) {
        let objRepeticiones = {};
        let repMaximas = 0;

        //Calculo de Repeticiones
        col.forEach(function (i) {
            objRepeticiones[i] = (objRepeticiones[i] || 0) + 1;

            if (repMaximas < objRepeticiones[i]) {
                repMaximas = objRepeticiones[i];
            }
        });

        return Object.keys(objRepeticiones).filter(function (clave) {
            return objRepeticiones[clave] === repMaximas;
        });
    }



    resultado.appendChild(document.createElement('p')).textContent = `Media: ${media}`;
    resultado.appendChild(document.createElement('p')).textContent += `Mediana: ${mediana}`;
    resultado.appendChild(document.createElement('p')).textContent += `Suma: ${suma}`;
    resultado.appendChild(document.createElement('p')).textContent += `Minimo: ${minimo}`;
    resultado.appendChild(document.createElement('p')).textContent += `Maximo: ${maximo}`;
    resultado.appendChild(document.createElement('p')).textContent += `Más Repetidos: ${repetidos}`;
});

function bienvenido() {
    const firstChild = resultado.appendChild(document.createElement('div'));
    const parrafo = firstChild.appendChild(document.createElement('p'));
    const boton = firstChild.appendChild(document.createElement('button'));

    parrafo.classList.add('parrafo_intro');
    boton.classList.add('boton_intro');

    parrafo.textContent = "¡Bienvenido a esta página de testeo de Javascript y Typescript! Haz click en el botón de abajo si estas listo para comenzar."

    boton.textContent = "Entendido";
    boton.addEventListener('click', () => {
        alert("Sabes hacer click a un botón, ahora usa el resto de botones.");
        crearFormulario();
    });
}

document.addEventListener('DOMContentLoaded', bienvenido);
p8.addEventListener('click', bienvenido);

function crearFormulario() {
    resultado.textContent = '';
    resultado.innerHTML = `
    <form>
        <label for="name">Nombre</label>
        <input type="text" id="name" name="name" placeholder="Escribe aquí tu nombre..">

        <div>
            <label for="age">Edad</label>
            <input type="number" id="age" name="age" placeholder="Escribe aquí tu edad..">
            <label for="email">Correo</label>
            <input type="text" id="email" name="email" placeholder="Escribe aquí tu correo.."> 
        </div>

        <label for="country">País</label>
        <select id="country" name="country">
            <option value="esp">España</option>
            <option value="cat">Cataluña</option>
            <option value="otr">Otro</option>
        </select>
        <input type="submit" value="Enviar">
    </form>
    `
}

p9.addEventListener('click', crearFormulario);