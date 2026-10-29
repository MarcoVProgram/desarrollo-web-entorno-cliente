"use strict";
let nombre = "Pepe";
let nombre2 = "Juan";
let num = 45;
let x = num + nombre;
x += num;
console.log(x);
let cosa = "Hola";
cosa = 45;
console.log(cosa);
function cosas(cosa) {
    console.log(typeof cosa);
    return cosa;
}
let otracosa;
otracosa = cosas("a");
console.log(otracosa);
console.log(cosas("nasis"));
let num2 = "Hola";
console.log(num2);
function sumar(n1, n2) {
    return n1 + n2;
}
let result = sumar(num, num2);
console.log(result);
let comando = function () {
    for (let i = 1; i < 100; i++) {
        console.log(i);
    }
};
sumar(comando(), comando());
