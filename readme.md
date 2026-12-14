# Conceptos JS · TP2
 
Trabajo práctico del **Módulo 2** de RollingCode School (Full Stack). Resolución de los ejercicios 1, 2, 3, 6, 7 y 8 del TP2 de JavaScript.
 
**Autor:** Francisco Exequiel Díaz
 
## Objetivo
 
Completar los ejercicios posibles del TP2 aplicando lo visto en clase: variables, condicionales, `switch`, ciclos (`for`, `while` y `do-while`), acumuladores y contadores.
 
## Temario aplicado
 
| Concepto | Para qué sirve | Dónde se usa |
|---|---|---|
| Variables (`const` y `let`) | Guardar valores fijos o que cambian | Todos los ejercicios |
| Condicionales (`if / else if / else`) | Ejecutar código según una condición | Todos los ejercicios |
| Operadores de comparación y lógicos | Comparar valores y combinar condiciones (`\|\|` OR, `&&` AND) | Comparación en todos; lógicos en los ejercicios 1, 2, 3, 7 y 8 |
| Estructura `switch` | Evaluar una variable contra varios casos posibles | Ejercicio 2 |
| Ciclo `for` | Repetir una acción una cantidad de veces conocida (inicialización, condición de parada y actualización) | Ejercicios 6, 7 y 8 |
| Ciclos anidados | Un `for` dentro de otro: el de afuera recorre las líneas y el de adentro recorre cada línea | Ejercicios 6, 7 y 8 |
| Ciclo `do-while` | Repetir un bloque garantizando que se ejecute al menos una vez | Ejercicio 3 |
| Acumulador y contador | El acumulador junta valores o texto; el contador cuenta cuántas veces ocurre algo | Ejercicios 3, 6, 7 y 8 |
 
El ciclo `while` también forma parte del temario, pero estos ejercicios no lo necesitaron.
 
## Estructura del proyecto
 
```
index.html
css/
  style.css
js/
  ejercicio/
    ejercicio-1.js
    ejercicio-2.js
    ejercicio-3.js
    ejercicio-6.js
    ejercicio-7.js
    ejercicio-8.js
README.md
```
 
## Cómo ejecutarlo
 
1. Abrir `index.html` en el navegador.
2. Responder los cuadros de diálogo que aparecen (`prompt`, y `confirm` en el ejercicio 3). El ejercicio 6 no pide datos.
3. Ver el resultado en la página. También se muestra en la consola (`console.log`), que se abre con **F12** (pestaña *Console*). El ejercicio 2 además lo muestra en un `alert`, como pide la consigna.
 
El `index.html` carga un solo ejercicio a la vez. Para probar otro, se cambia el número en la línea del script y se recarga la página:
 
```html
<script src="./js/ejercicio/ejercicio-1.js"></script>
```
 
## Ejercicios

### Ejercicio 6 · Pirámide del 1 al 30
 
**Consigna:** Escribir una pirámide del 1 al 30 donde cada línea repite su número tantas veces como indica ese número.
 
**Ejemplo:** `1`, `22`, `333`, `4444`, `55555`, `666666`, … hasta la línea del 30
 
**Conceptos usados:** ciclo `for`, ciclos anidados (un `for` dentro de otro), acumuladores de texto (`linea` y `resultado`), `if`, salto de línea `\n`.
 
```javascript
// Ejercicio 6: pirámide del 1 al 30
// Cada línea repite su número tantas veces como indica ese número: 1, 22, 333, 4444...
 
let resultado = "";   // acumulador: guarda la pirámide completa
 
// Ciclo de afuera: recorre las líneas (del 1 al 30)
for (let i = 1; i <= 30; i++) {
  let linea = "";     // acumulador de la línea actual (empieza vacía en cada vuelta)
 
  // Ciclo de adentro: agrega el número i a la línea, i veces
  for (let j = 1; j <= i; j++) {
    linea += i;
  }
 
  resultado += linea;
 
  // Salto de línea entre una línea y la siguiente (no después de la última)
  if (i < 30) {
    resultado += "\n";
  }
}
 
// Se muestra en la consola y también en la página
console.log(resultado);
document.body.insertAdjacentHTML(
  "beforeend",
  '<div class="container py-4"><h1 class="h4">Ejercicio 6</h1><pre class="bg-body-secondary p-3 rounded overflow-auto">' + resultado + "</pre></div>"
);
```
 
### Ejercicio 7 · Pirámide inversa
 
**Consigna:** Escribir una pirámide inversa de los números del 1 al número que indique el usuario (no mayor de 50). Cada línea repite su número tantas veces como indica ese número, empezando por el más grande.
 
**Ejemplo:** Con `30`: la primera línea es el `30` repetido 30 veces, luego el `29` repetido 29 veces, … hasta `333`, `22` y `1`
 
**Conceptos usados:** ciclo `for` descendente (`i--`), ciclos anidados, acumuladores de texto, validación con `||`, operador `%`, `if / else if / else`.
 
```javascript
// Ejercicio 7: pirámide inversa del número indicado (máximo 50) hasta 1
// Ejemplo con 30: la primera línea es 30 repetido 30 veces y la última es 1
 
const texto = prompt("Ingresá un número del 1 al 50:");
const n = Number(texto);
 
let resultado = "";   // acumulador: guarda la pirámide completa (o el mensaje de error)
 
if (texto === null || texto.trim() === "" || isNaN(n) || n % 1 !== 0) {
  resultado = "Tenés que ingresar un número entero válido.";
} else if (n < 1 || n > 50) {
  resultado = "El número tiene que estar entre 1 y 50.";
} else {
  // Ciclo de afuera: va de n hasta 1 (de mayor a menor)
  for (let i = n; i >= 1; i--) {
    let linea = "";
 
    // Ciclo de adentro: agrega el número i a la línea, i veces
    for (let j = 1; j <= i; j++) {
      linea += i;
    }
 
    resultado += linea;
 
    // Salto de línea entre una línea y la siguiente (no después de la última)
    if (i > 1) {
      resultado += "\n";
    }
  }
}
 
// Se muestra en la consola y también en la página
console.log(resultado);
document.body.insertAdjacentHTML(
  "beforeend",
  '<div class="container py-4"><h1 class="h4">Ejercicio 7</h1><pre class="bg-body-secondary p-3 rounded overflow-auto">' + resultado + "</pre></div>"
);
```
 
### Ejercicio 8 · Pirámide 1, 12, 123…
 
**Consigna:** Generar la pirámide con los números del 1 al número que indique el usuario (no mayor de 50): cada línea escribe los números desde el 1 hasta el de esa línea.
 
**Ejemplo:** Con `6`: `1`, `12`, `123`, `1234`, `12345`, `123456`
 
**Conceptos usados:** ciclo `for`, ciclos anidados, acumuladores de texto, validación con `||`, operador `%`, `if / else if / else`.
 
```javascript
// Ejercicio 8: pirámide 1, 12, 123, 1234... hasta el número indicado (máximo 50)
 
const texto = prompt("Ingresá un número del 1 al 50:");
const n = Number(texto);
 
let resultado = "";   // acumulador: guarda la pirámide completa (o el mensaje de error)
 
if (texto === null || texto.trim() === "" || isNaN(n) || n % 1 !== 0) {
  resultado = "Tenés que ingresar un número entero válido.";
} else if (n < 1 || n > 50) {
  resultado = "El número tiene que estar entre 1 y 50.";
} else {
  // Ciclo de afuera: recorre las líneas (de 1 hasta n)
  for (let i = 1; i <= n; i++) {
    let linea = "";
 
    // Ciclo de adentro: escribe los números del 1 al i, uno al lado del otro
    for (let j = 1; j <= i; j++) {
      linea += j;
    }
 
    resultado += linea;
 
    // Salto de línea entre una línea y la siguiente (no después de la última)
    if (i < n) {
      resultado += "\n";
    }
  }
}
 
// Se muestra en la consola y también en la página
console.log(resultado);
document.body.insertAdjacentHTML(
  "beforeend",
  '<div class="container py-4"><h1 class="h4">Ejercicio 8</h1><pre class="bg-body-secondary p-3 rounded overflow-auto">' + resultado + "</pre></div>"
);
```
 
## Decisiones a tener en cuenta
 
- **Ejercicios 6, 7 y 8:** los números de dos cifras se repiten o se escriben completos (por ejemplo, la línea del 10 es `10` repetido 10 veces). En los ejercicios 7 y 8 solo se aceptan números enteros entre 1 y 50; en otro caso se muestra un mensaje.
 
## Tecnologías
 
- HTML5
- Bootstrap 5.3.9 (por CDN)
- JavaScript