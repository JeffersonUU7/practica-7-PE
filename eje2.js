import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Ingresa números separados por coma: ", (entrada) => {
  const numeros = entrada.split(",").map((n) => parseFloat(n.trim()));
  const suma = numeros.reduce((acc, num) => acc + num, 0);
  console.log("Array:", numeros);
  console.log("Suma total:", suma);
  rl.close();
});
