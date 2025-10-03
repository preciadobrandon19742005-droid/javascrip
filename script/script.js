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
//fincion que recibe parametros

function sumar(a,b){
    let resultado;
    resultado=a+b;
    return resultado;

}
//llamamos a la funcion sumar

var suma=sumar(40,50);
document.write("<br> la suma es: " + suma);
/* 
operadores artimeticos:

+suma
-resta
*multiplicacion
/ divicion
% modulo (resta de una divicion)
++ : incremento 
-- : decremento

operadores de asignacion:

estos operadores se utiliza para asignar valores a las
variables

variables:

= : ASIGNACION SIMPLE
+= : asignacion son suma (y += b es equibalente a y=y+b)
-= : asignacion con resta (y -= b es equivalente a y=y-b)
=== : igualdad estricta (compaa valor y tipo) 6 === "b")

!= : desigualdad ( compara solo valor)
> : menor que 
< : mayor que
>= : mayor o igual que 
<= : menor o igual que

operadores logicos:
estos operadores se utilizan para comparar valores y devuelve un valor booleano (true o false).
 &&: ADN devuelve true si ambas son verdaderas
 !! : OR devuelve true si al menos una de las condiciones
 ! : NOt invierte el valor de una condicion 

 la condicional nos permite ejecutar un bloque de codigo si se cumple una condicion 

*/
/*la condicional nos permite ejecutar un bloque de codigo si se cumple una condicion

sintaxis: if(condicinal)
    // bloque de codigo a ejecutar si la condicion es verdadera
}else{ 
    // bloque de codigo a jecutar si la condicion es falsa 

*/

//crear un script donde se verifique la edad mayor entre dos personas

var edadElvis =40;
var edadJustin =29;

if(edadElvis>edadJustin){
    document.writeln("<br> Elvis es mayor que Justim");
}else{ 
    document.writeln("<br> Justin es menor que Elvis");   
   
}