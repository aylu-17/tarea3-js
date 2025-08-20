// ejercicio 1
let nombre = "aylu"
console.log("mi nombre es " , nombre)

//ejercicio 2

let num1 = 8
let num2= 10
let suma = num1+num2;
console.log ("La suma es " , suma)

//ejercicio 3
let esMenordeEdad=false
console.log("Es menor de edad " , esMenordeEdad)

// ejercicio 4
let ciudad = "Buenos Aires";
console.log("Ciudad antes:", ciudad);
ciudad = "Córdoba";
console.log("Ciudad después:", ciudad);

//ejercicio 5
console.log("Tipo de nombre:", typeof nombre);
console.log("Tipo de num1:", typeof num1);
console.log("Tipo de num2:", typeof num2);
console.log("Tipo de suma:", typeof suma);
console.log("Tipo de esMenordeEdad:", typeof esMenordeEdad);
console.log("Tipo de ciudad:", typeof ciudad);

//ejercicio 6
let numeroA = Number(prompt("Ingrese el primer número:"));
let numeroB = Number(prompt("Ingrese el segundo número:"));
if (numeroA > numeroB) {
    console.log("El número mayor es:", numeroA);
} else if (numeroB > numeroA) {
    console.log("El número mayor es:", numeroB);
} else {
    console.log("Ambos números son iguales.");
}

//ejercicio 7
let edad = Number(prompt("Ingrese la edad :"));
if (edad > 18) {
    console.log("Es mayor de edad : ", edad);
} else{
    console.log("Es menor de edad : ", numeroB);
} 

//ejercicio 8
let dia =  String(prompt("ingresar dia"));
if (dia === "sábado" || dia === "domingo") {
    console.log(dia + " es fin de semana");
} else {
    console.log(dia + " es laboral");
}

// ejercicio 9
let numero1 = Number(prompt("Ingrese el primer número para la calculadora:"));
let numero2 = Number(prompt("Ingrese el segundo número para la calculadora:"));
let operador = prompt("Ingrese el operador (+, -, *, /):");
let resultado;

if (operador === "+") {
    resultado = numero1 + numero2;
    console.log("Resultado:", resultado);
} else if (operador === "-") {
    resultado = numero1 - numero2;
    console.log("Resultado:", resultado);
} else if (operador === "*") {
    resultado = numero1 * numero2;
    console.log("Resultado:", resultado);
} else if (operador === "/") {
    if (numero2 !== 0) {
        resultado = numero1 / numero2;
        console.log("Resultado:", resultado);
    } else {
        console.log("No se puede dividir por cero.");
    }
} else {
    console.log("Operador no es válido.");
}

// ejercicio 10
function saludar() {
    console.log("Hola, mundo");
}
saludar();

// ejercicio 11
function sumaa(){
    let num1 = 8
    let num2= 10
    let suma = num1+num2;
    console.log ("La suma es " , suma)
}
sumaa();
    
// ejercicio 12
function saludo () {
    let saludo =  String(prompt("ingresar tu nombre"));
    console.log("Hola,",saludo);
}
saludo();

//ejercicio 13

const saluda = () => console.log("Holaa");
saluda();


const saludoss = () => {
    let nombre = String(prompt("Ingresar tu nombre"));
    console.log("Hola,", nombre);
};
saludoss();

const sumaUsuario = () => {
    let num1 = Number(prompt("Ingrese el primer número"));
    let num2 = Number(prompt("Ingrese el segundo número"));
    let suma = num1 + num2;
    console.log("La suma es:", suma);
};
sumaUsuario();

//ejercicio 14
const frutas = ["Manzana", "Banana", "Naranja", "Pera", "Uva"];
console.log(frutas);
//ejercicio 15
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}
//ejercicio 16
const numeros = [2, 5, 8, 3, 7];
let sumar = 0;
for (let i = 0; i < numeros.length; i++) {
    sumar += numeros[i];
}
console.log("La suma total es:", sumar);


//ejercicio 17
const tablaMultiplicar = () => {
    let num = Number(prompt("Ingresa un número para generar su tabla de multiplicar"));
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }
};
tablaMultiplicar();

//ejercicio 18
let contador = 1;
while (contador <= 10) {
    console.log(contador);
    contador++;
}
//ejercicio 19
const persona = {
    nombre: "Aylu",
    edad: 25,
    ciudad: "Buenos Aires"
};
console.log(persona);

//ejercicio 20
console.log("Nombre:", persona.nombre);
console.log("Edad:", persona.edad);
console.log("Ciudad:", persona.ciudad);

//ejercicio 21
const personas = [
    { nombre: "Aylu", edad: 25, ciudad: "Buenos Aires" },
    { nombre: "Juan", edad: 30, ciudad: "Córdoba" },
    { nombre: "María", edad: 28, ciudad: "Rosario" }
];

//ejercicio 22
const mostrarMensaje = persona => {
    console.log(`Hola, soy ${persona.nombre} y tengo ${persona.edad} años`);
};
