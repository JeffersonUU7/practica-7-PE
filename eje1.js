import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("¿Cuántos elementos deseas ingresar? ", (cantidad) => {
  let array = [];
  let total = parseInt(cantidad);
  let i = 0;

  function pedirDato() {
    if (i < total) {
      rl.question(`Ingresa el valor para el elemento ${i + 1}: `, (valor) => {
        array.push({ id: i + 1, valor });
        i++;
        pedirDato();
      });
    } else {
      console.log("Array de objetos:", array);
      rl.close();
    }
  }

  pedirDato();
});
