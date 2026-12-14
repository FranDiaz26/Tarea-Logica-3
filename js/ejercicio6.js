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


console.log(resultado);
document.body.insertAdjacentHTML(
  "beforeend",
  '<div class="container py-4"><h1 class="h4">Ejercicio 6</h1><pre class="bg-body-secondary p-3 rounded overflow-auto">' + resultado + "</pre></div>"
);