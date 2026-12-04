//funções
const botoesPedras = document.querySelectorAll('.pedra-card__botao');

botoesPedras.forEach(botao => {
    botao.addEventListener('click', () => {
        const card = botao.closest('.pedra-card');

        const aberto = card.classList.toggle('ativo');

        botao.setAttribute('aria-expanded', aberto);
    });
});

//Interação 1: Fazer com que o usuário clique em alguma imagem no catálogo de Pedras Preciosas e aparecer uma breve descrição da gema e um link externo (Abordando mais informações sobre a pedra)

const botao1 = document.getElementById('botao1');
const botao2 = document.getElementById('botao2');
const botao3 = document.getElementById('botao3');
const botao4 = document.getElementById('botao4');
const botao5 = document.getElementById('botao5');
const botao6 = document.getElementById('botao6');

const azul = document.querySelector('.categoria-azul');
const verde = document.querySelector('.categoria-verde');
const vermelha = document.querySelector('.categoria-vermelha');
const violeta = document.querySelector('.categoria-violeta');
const branca = document.querySelector('.categoria-branca');

botao1.addEventListener('click', function () {
    azul.style.display = 'block';
    verde.style.display = 'block';
    vermelha.style.display = 'block';
    violeta.style.display = 'block';
    branca.style.display = 'block';
});

botao2.addEventListener('click', function () {
    azul.style.display = 'block';
    verde.style.display = 'none';
    vermelha.style.display = 'none';
    violeta.style.display = 'none';
    branca.style.display = 'none';
});

botao3.addEventListener('click', function () {
    azul.style.display = 'none';
    verde.style.display = 'block';
    vermelha.style.display = 'none';
    violeta.style.display = 'none';
    branca.style.display = 'none';
});

botao4.addEventListener('click', function () {
    azul.style.display = 'none';
    verde.style.display = 'none';
    vermelha.style.display = 'block';
    violeta.style.display = 'none';
    branca.style.display = 'none';
});

botao5.addEventListener('click', function () {
    azul.style.display = 'none';
    verde.style.display = 'none';
    vermelha.style.display = 'none';
    violeta.style.display = 'block';
    branca.style.display = 'none';
});

botao6.addEventListener('click', function () {
    azul.style.display = 'none';
    verde.style.display = 'none';
    vermelha.style.display = 'none';
    violeta.style.display = 'none';
    branca.style.display = 'block';
});

//Interação tipo 2: Quando clica em um tipo de botão de filtro, aparece só uma categoria.

console.log('Sucesso')




