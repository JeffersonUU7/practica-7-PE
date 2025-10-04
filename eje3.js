import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Ingresa números separados por coma: ", (entrada) => {
  const numeros = entrada.split(",").map((n) => parseFloat(n.trim()));

  rl.question("Ingresa el valor límite: ", (limite) => {
    const numLimite = parseFloat(limite);
    const mayores = numeros.filter((n) => n > numLimite);
    console.log(`Hay ${mayores.length} números mayores que ${numLimite}`);
    rl.close();
  });
});
