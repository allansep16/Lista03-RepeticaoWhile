let numero = Number(prompt("Digite um número inteiro:"));
console.log("Dígitos de " + numero + ":");
let numeroStr = Math.abs(numero).toString();
let i = 0;
while (i < numeroStr.length) {
    console.log(numeroStr[i]);
    i++;
}