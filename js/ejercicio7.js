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


console.log(resultado);
document.body.insertAdjacentHTML(
  "beforeend",
  '<div class="container py-4"><h1 class="h4">Ejercicio 7</h1><pre class="bg-body-secondary p-3 rounded overflow-auto">' + resultado + "</pre></div>"
);