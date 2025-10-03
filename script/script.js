document.writeln("hola mundo desde un archivo externo");
/*
variable: Es un espacio de memoria donde se almacena un dato y que se puede cambambiar durante 
la ejecucion del programa. y se la puede eliminar cuando ya no se la necesite 

tipos de variables:

variables primitivas: almacenan datos simples.
variables de tip objeto: almacena datos complejos. 

Tipos de datos:

1. Numericas: enteros y decimales.
2. variables de tipo objeto: cadena de texto, booleanos, arreglos y objetos.
3. especiales: las null y undefined

Declaraciones de variables:

1. var: la declaracion de uan variable con alcance global o local a una funcion pero no a un bloque.

2. let: declaracion de variable con alcance de bloque.

3. const: declaracion de variabvle con alcance de bloque, pero su valor no puede cambiar.

sintaxis: una variable no puede iniciar con un numero, no puede contener espacios 
no puede ser una palabra reservada, se recomienda usar camelcase.

*/

var edad = 19;
var nombre = "pedro";
var estatura = 1.75;
var esSoltero = true;
var hijo = null;
var direccion = undefined;
var paises = ["Argentina", "Brasil", "colombia"];//
//document.writeln("<br>");
document.writeln("<h1>manejo de java script</h1>");
//document.writeln("<br>");
document.writeln("Mi edad es: " + edad);

//funciones en javascript: 
function mostrarNombre() {
    let nombre = "juan";
    document.writeln("<br>");
    document.writeln("Mi nombre es: " + nombre);
}
//llamamos a l function
mostrarNombre()
document.writeln("<br> nombre" + nombre);

