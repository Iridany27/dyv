/**
 * Proyecto: Búsqueda del Máximo (Divide and Conquer)
 * Estudiante: Alondra Iridany Saucedo Jiménez
 */

const numeros = [12, 45, 8, 99, 23, 56, 1, 102, 34];

/**
 * Función que encuentra el número máximo usando Divide y Vencerás
 */
function encontrarMaximo(arr) {
    // CASO BASE: Si el arreglo tiene solo un elemento, ese es el máximo
    if (arr.length === 1) {
        return arr[0];
    }

    // DIVIDIR: Encontramos el punto medio y dividimos el arreglo en dos
    const mitad = Math.floor(arr.length / 2);
    const izquierda = arr.slice(0, mitad);
    const derecha = arr.slice(mitad);

    // VENCER (Recursión): Buscamos el máximo en cada mitad
    const maxIzquierda = encontrarMaximo(izquierda);
    const maxDerecha = encontrarMaximo(derecha);

    // COMBINAR: Comparamos los dos resultados y devolvemos el mayor
    return maxIzquierda > maxDerecha ? maxIzquierda : maxDerecha;
}

// Ejecución
console.log("--- Búsqueda de Máximo (Divide and Conquer) ---");
console.log("Arreglo a analizar:", numeros);

const maximoFinal = encontrarMaximo(numeros);
console.log(`El número máximo encontrado es: ${maximoFinal}`);