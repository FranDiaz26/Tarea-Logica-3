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


console.log(resultado);
document.body.insertAdjacentHTML(
  "beforeend",
  '<div class="container py-4"><h1 class="h4">Ejercicio 8</h1><pre class="bg-body-secondary p-3 rounded overflow-auto">' + resultado + "</pre></div>"
);