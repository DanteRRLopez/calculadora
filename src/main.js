/*
Nombre: Dante Roberto Reyna López
Actividad: Calculadora

Instrucciones:
  Terminar la función llamada addTwoNumbers

  Está función debe:

  Recibir dos parametros
  Mostrar en consola la suma de los dos parametros recibidos en la funcion

*/

/*
Código anterior

// Sumar dos números a y b

export function addTwoNumbers(a, b){
  //aqui va tu código
  console.log(a+b)
}


// restar dos números a y v

export function subtractTwoNumbers(a, b) {
  console.log(a - b);
}
*/ 

/* Nuevas instrucciones
  Instrucciones
  1.	Crear una rama nueva llamada betterCal
    a.	git branch nombre de la rama para crear una nueva rama
    b.	git switch nombre de la rama para moverse a la rama
  2.	En la rama nueva hacer lo siguiente
    a.	Crear funciones para sumar, restar, multiplicar y dividir
    b.	utilizar una estructura de control como if o switch para darle opciones al usuario mediante un prompt,  y dependiendo de la opción seleccionada ejecutar la operación. 
    c.	Pedir dos dígitos por operación que sean ingresados por prompt
    d.	mostrar el resultado en consola

*/

// Nuevo código

function sumar(a, b) {
  console.log(a + b);
}

function restar(a, b) {
  console.log(a - b);
}

function multiplicar(a, b) {
  console.log(a * b);
}

function dividir(a, b) {
  console.log(a / b);
}


const opcion = prompt("Elige una opción:\n1) Sumar\n2) Restar\n3) Multiplicar\n4) Dividir");

const a = +prompt("Ingresa el primer número:");
const b = +prompt("Ingresa el segundo número:");


switch (opcion) {
  case "1":
    sumar(a, b);
    break;
  case "2":
    restar(a, b);
    break;
  case "3":
    multiplicar(a, b);
    break;
  case "4":
    dividir(a, b);
    break;
  default:
  alert("Opción no válida")
}

