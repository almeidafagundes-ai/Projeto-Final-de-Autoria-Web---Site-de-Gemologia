//funções
const botoesPedras = document.querySelectorAll('.pedra-card__botao');

botoesPedras.forEach(botao => {
    botao.addEventListener('click', () => {
        const card = botao.closest('.pedra-card');

        const aberto = card.classList.toggle('ativo');

        botao.setAttribute('aria-expanded', aberto);
    });
});

//Interação 1:Fazer o addEventListener aparecer um link externo, levando ele a outro site, com mais informações







