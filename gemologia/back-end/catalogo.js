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







