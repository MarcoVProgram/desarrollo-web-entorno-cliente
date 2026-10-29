let nombre : string = "Pepe";
let nombre2 = "Juan";

let num = 45;

let x = num + nombre
x += num;
console.log(x);

let cosa : number | string = "Hola";
cosa = 45;
console.log(cosa);

function cosas(cosa : any) : void {
    console.log(typeof cosa);
    return cosa;
}

let otracosa : void;

otracosa = cosas("a");
console.log(otracosa);
console.log(cosas("nasis"));

let num2 : number = "Hola" as any;
console.log(num2);

function sumar(n1 : number, n2 : number) : number {
    return n1 + n2;
}

let result : number = sumar(num, num2);
console.log(result);

let comando : any = function () {
    for (let i = 1; i < 100; i++) {
        console.log(i);
    }
}

sumar(comando(), comando());