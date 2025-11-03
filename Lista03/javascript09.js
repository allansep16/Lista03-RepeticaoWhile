let soma = 0;
let i = 1;
while (i <= 5) {
    let nome = prompt("Digite o nome da " + i + "ª pessoa:");
    let idade = Number(prompt("Digite a idade de " + nome + ":"));
    soma += idade;
    i++;
}
let media = soma / 5;
console.log("Média das idades: " + media.toFixed(2));