let soma = 0;
let i = 1;
while (i <= 5) {
    let num = Number(prompt("Digite o " + i + "º número:"));
    soma += num;
    i++;
}
let media = soma / 5;
console.log("Média: " + media.toFixed(2));