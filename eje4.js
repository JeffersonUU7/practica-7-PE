import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Ingresa nombres separados por coma: ", (entrada) => {
  const nombres = entrada.split(",").map((n) => n.trim());

  rl.question("¿Qué nombre deseas buscar? ", (buscar) => {
    const encontrado = nombres.find((n) => n.toLowerCase() === buscar.toLowerCase());
    if (encontrado) {
      console.log(`✅ El nombre "${buscar}" existe en el array`);
    } else {
      console.log(`❌ El nombre "${buscar}" NO está en el array`);
    }
    rl.close();
  });
});
