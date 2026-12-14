const botão = document.getElementById("botao-contato");
const contato = document.getElementById("contato");

botão.addEventListener("click", function() {
    contato.textContent = "Meu e-mail: leandrodaconceicaovicentegil";

    botão.textContent = "Contato exibido";
});

const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");
const botao = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

botao.addEventListener("click", function() {

    const valor1 = Number(nota1.value);
    const valor2 = Number(nota2.value);

    const media = (valor1 + valor2) / 2;

    if (media >= 6) {
        resultado.textContent = "Sua média é " + media + " - Aprovado!";
    } else {
        resultado.textContent = "Sua média é " + media + " - Reprovado!";
    }

});