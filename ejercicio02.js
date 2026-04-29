//Calculadora de precio con descuento
//Instruccion:
//Declara una constante precioOriginal con valor 150.
//Declara una constante descuento con valor 20 (20%).
//Calcula el precio final después del descuento.

const precioOriginal = 150;
const descuento = 20; // porcentaje

// Calcula el monto del descuento
const montoDescuento = precioOriginal * 0.20;

// Calcula el precio final
const precioFinal = precioOriginal - montoDescuento;

console.log(`Precio original: $${precioOriginal}`);
console.log(`Descuento (${descuento}%): $${montoDescuento}`);
console.log(`Precio final: $${precioFinal}`);
