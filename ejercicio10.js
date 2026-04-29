//Tabla de multiplicar
//Temas: for / const
//Declara una variable numero y muestra su tabla de multiplicar del 1 al 10

const numero = 7;
console.log(`--- Tabla del ${numero} ---`);
for (let i = 1; i <= 10; i++) {
    console.log(`${numero} * ${i} = ${numero * i}`);
}

