console.log("Hola desde el archivo JS");

//variable
let nombre = "Ana";
let edad = 20;
var ciudad = "Bogota";

//Tipos de datos
 let texto ="Hola"; //String
 let numero = 10; //number
 let actividad = true; //boolean
 let nada = null; //null
 let indefinido; //undefinido

 console.log(typeof(texto) );

//Arreglos - Arrays - Vectores
 let frutas = [ "manzana", "pera", "uva"];
 console.log(frutas);

//Bucles - Ciclos
 for (let i = 0; i < 5; i++) {
 	console.log("Iteración: " + i);
 }

 for (let i = 0; i <  3; i++) {
 	console.log(frutas[i]);
}

for (let fruta of frutas) {
	console.log(fruta);
}

//Objetos - Objects
let persona = {
	nombre: "Anyela",
	edad: 16,
	estudiante: true,
}

console.log(persona);

//Operadores Básicos
let a = 5;
let b = 3;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);

//Condicionales
edad = 18;

if ( edad >= 18 ) {
	console.log("Eres mayor de edad");
} else {
	console.log("Eres menor de edad");
}

//funciones 
function saludar(nombre) {
	console.log("Hola " + nombre);
}

nombre = "Anyela";
saludar(nombre);

//Manipulación del Dom
//Selección elementos
let titulo = document.getElementById("titulo");
console.log(titulo.textContent);

let parrafos = document.getElementsByTagName("p");
console.log(parrafos[0].textContent);
console.log(parrafos[1].textContent);

console.log("parrafos con ciclo for");
for (let i = 0; i < 3; i++) {
	console.log(parrafos[i].textContent);
}

console.log("parrafos con ciclo for of");
for (let parrafo of parrafos) {
	console.log(parrafo.textContent);
}


//Modificar contenido
titulo.textContent = "Nuevo titulo";
titulo.style.color = "red";

let boton = document.getElementById("miBoton");

boton.addEventListener("click", () => {
	alert("¡Boton presionado!");
});

let btnSaludar = document.getElementById("btnSaludar");
let inputNombre = document.getElementById("nombre");
let h2Saludar = document.getElementById("saludar");


btnSaludar.addEventListener("click", () => {
	nombre = inputNombre.value;
	h2Saludar.textContent = "Hola " + nombre + "!";
	h2Saludar.style.color = "blue"
});