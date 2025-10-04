import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Ingresa números (pueden repetirse) separados por coma: ", (entrada) => {
  const numeros = entrada.split(",").map((n) => parseFloat(n.trim()));
  const unicos = numeros.filter((num, index) => numeros.indexOf(num) === index);
  console.log("Array original:", numeros);
  console.log("Array sin repetidos:", unicos);
  rl.close();
});
