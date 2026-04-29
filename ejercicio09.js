//numeros pares e impares
//temas: for if / else
//recorre los numeros del 1 al 15
for (let i = 1; i <= 15; i++) {
  if (i % 2 === 0) {// el operador modulp % devuelve el residuo
    console.log(i, 'par');
  } else {
    console.log(i, 'impar');
  }
}