// 1
function crearMapa(claves, valores) {
  let mapa = new Map();
  for (let i = 0; i < claves.length; i++) {
    mapa.set(claves[i], valores[i]);
  }
  return mapa;
}

// 2
function contarFrecuencia(arreglo) {
  let mapa = new Map();
  for (let num of arreglo) {
    mapa.set(num, (mapa.get(num) || 0) + 1);
  }
  return mapa;
}

// 3
function intercambiarClavesValores(mapa) {
  let nuevo = new Map();
  for (let [clave, valor] of mapa) {
    nuevo.set(valor, clave);
  }
  return nuevo;
}

// 4
function cambiarCiudad(persona, nuevaCiudad) {
  persona.ciudadResidencia = nuevaCiudad;
  return persona;
}

// 5
function mostrarPropiedades(obj) {
  let contador = 0;
  for (let prop in obj) {
    console.log(prop + ": " + obj[prop]);
    contador++;
  }
  return contador;
}

// 6
class EquipoFutbol {
  constructor(nombre, ciudad) {
    this.nombre = nombre;
    this.ciudad = ciudad;
  }
  saludar() {
    return `Hola, somos ${this.nombre} de ${this.ciudad}`;
  }
}

// 7
class CuentaBancaria {
  constructor(titular, saldo) {
    this.titular = titular;
    this.saldo = saldo;
  }
  depositar(monto) {
    this.saldo += monto;
  }
  retirar(monto) {
    if (monto <= this.saldo) this.saldo -= monto;
  }
}

// 8
class Persona {
  constructor(nombre, edad, ciudad) {
    this.nombre = nombre;
    this.edad = edad;
    this.ciudad = ciudad;
  }
  toString() {
    return `${this.nombre}, ${this.edad} años, vive en ${this.ciudad}`;
  }
}
class Estudiante extends Persona {
  constructor(nombre, edad, ciudad, carrera, promedio) {
    super(nombre, edad, ciudad);
    this.carrera = carrera;
    this.promedio = promedio;
  }
  estudiar() {
    return `${this.nombre} está estudiando ${this.carrera}`;
  }
  aprobar() {
    return `${this.nombre} tiene promedio ${this.promedio}`;
  }
  toString() {
    return `Estudiante: ${super.toString()}, carrera: ${this.carrera}, promedio: ${this.promedio}`;
  }
}
class Profesor extends Persona {
  constructor(nombre, edad, ciudad, curso, experiencia) {
    super(nombre, edad, ciudad);
    this.curso = curso;
    this.experiencia = experiencia;
  }
  enseñar() {
    return `${this.nombre} enseña ${this.curso}`;
  }
  evaluar() {
    return `${this.nombre} tiene ${this.experiencia} años de experiencia`;
  }
  toString() {
    return `Profesor: ${super.toString()}, curso: ${this.curso}, experiencia: ${this.experiencia}`;
  }
}
function mostrarObjetos(arreglo) {
  for (let obj of arreglo) {
    console.log(obj.toString());
  }
}

// 9
let p1 = document.getElementById("p1");
let todosParrafos = document.getElementsByTagName("p");
let porClase = document.getElementsByClassName("texto");
console.log(p1);
console.log(todosParrafos);
console.log(porClase);

// 10
let titulo = document.querySelector("h1");
titulo.textContent = "DOM modificado con JavaScript";
titulo.style.color = "blue";
titulo.style.fontSize = "30px";

// 11
let lista = document.createElement("ul");
let li1 = document.createElement("li");
let li2 = document.createElement("li");
let li3 = document.createElement("li");
li1.textContent = "Elemento 1";
li2.textContent = "Elemento 2";
li3.textContent = "Elemento 3";
lista.appendChild(li1);
lista.appendChild(li2);
lista.appendChild(li3);
document.body.appendChild(lista);
let li4 = document.createElement("li");
li4.textContent = "Elemento 4";
lista.appendChild(li4);
lista.removeChild(li2);

// 12
let contenedor = document.getElementById("contenedor");
console.log(contenedor.parentElement);
console.log(contenedor.firstElementChild);
console.log(contenedor.lastElementChild);
console.log(contenedor.childNodes);

// Ejecución automática
console.log("----EJECUCIÓN----");
let mapa = crearMapa(["a","b","c"], [1,2,3]);
console.log(mapa);
console.log(contarFrecuencia([1,2,2,3,3,3]));
console.log(intercambiarClavesValores(mapa));
console.log(cambiarCiudad({nombre:"Luis",edad:20,ciudadResidencia:"Arequipa"}, "Lima"));
console.log("Propiedades:", mostrarPropiedades({a:1,b:2,c:3}));
let equipo = new EquipoFutbol("Melgar","Arequipa");
console.log(equipo.saludar());
let cuenta = new CuentaBancaria("Ana",1000);
cuenta.depositar(500);
cuenta.retirar(300);
console.log(cuenta);
let est = new Estudiante("Carlos",21,"Arequipa","Sistemas",17);
let prof = new Profesor("Rosa",40,"Lima","Matemática",15);
mostrarObjetos([est,prof]);
