const botao = document.getElementById("botao-contato");
const contato = document.getElementById("contato");

botao.addEventListener("click", function() {
    contato.textContent = "Meu e-mail: leandrodaconceicaovicentegil";

    botao.textContent = "Contato exibido";
});