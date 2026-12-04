const botton = document.getElementById("menu-hamburguer")
botton.addEventListener('click', function () {
    onclick = "cliqueMenuHamburguer"
})

console.log('sucesso')

// Menu hambúrguer
const botaoMenu = document.getElementById("menu-hamburguer");
const menu = document.getElementById("menu");

if (botaoMenu && menu) {

    botaoMenu.addEventListener("click", function() {
        menu.classList.toggle("ativo");
    });

    document.addEventListener("click", function(event) {

        if (!menu.contains(event.target) && !botaoMenu.contains(event.target)) {
            menu.classList.remove("ativo");
        }

    });

}

// Filtro da galeria
const todas = document.getElementById("a-botao1");
const minerais = document.getElementById("a-botao2");
const rochas = document.getElementById("a-botao3");

const grupoMinerais = document.querySelector(".a-minerais");
const grupoRochas = document.querySelector(".a-rochas");

// Mostrar tudo
if (todas) {
    todas.addEventListener("click", function() {
        grupoMinerais.style.display = "";
        grupoRochas.style.display = "";
    });
}

// Mostrar apenas minerais
if (minerais) {
    minerais.addEventListener("click", function() {
        grupoMinerais.style.display = "";
        grupoRochas.style.display = "none";
    });
}

// Mostrar apenas rochas
if (rochas) {
    rochas.addEventListener("click", function() {
        grupoMinerais.style.display = "none";
        grupoRochas.style.display = "";
    });
}

// Formulário
const formulario = document.querySelector(".sobre-form");

if (formulario) {

    const nome = document.getElementById("form-nome");
    const email = document.getElementById("form-email");
    const mensagem = document.getElementById("form-mensagem");

    formulario.noValidate = true;

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        // Apagar mensagens anteriores
        document.querySelectorAll(".mensagem-erro, .mensagem-sucesso").forEach(function(item) {
            item.remove();
        });

        nome.classList.remove("campo-invalido");
        email.classList.remove("campo-invalido");
        mensagem.classList.remove("campo-invalido");

        let valido = true;

        // Verificar nome
        if (nome.value.trim().length < 3) {
            nome.classList.add("campo-invalido");
            nome.insertAdjacentHTML("afterend", '<span class="mensagem-erro">Digite seu nome corretamente.</span>');
            valido = false;
        }

        // Verificar e-mail
        if (!email.value.trim().includes("@")) {
            email.classList.add("campo-invalido");
            email.insertAdjacentHTML("afterend", '<span class="mensagem-erro">Digite um e-mail válido.</span>');
            valido = false;
        }

        // Verificar mensagem
        if (mensagem.value.trim().length < 10) {
            mensagem.classList.add("campo-invalido");
            mensagem.insertAdjacentHTML("afterend", '<span class="mensagem-erro">Escreva uma mensagem maior.</span>');
            valido = false;
        }

        // Mostrar resultado
        if (valido) {
            formulario.insertAdjacentHTML("beforeend", '<p class="mensagem-sucesso">Formulário preenchido corretamente!</p>');
        }

    });
}

// Confirmar limpeza do formulário
if (formulario) {

    formulario.addEventListener("reset", function(event) {

        if (!confirm("Deseja realmente limpar o formulário?")) {
            event.preventDefault();
        } else {
            document.querySelectorAll(".mensagem-erro, .mensagem-sucesso").forEach(function(item) {
                item.remove();
            });

            nome.classList.remove("campo-invalido");
            email.classList.remove("campo-invalido");
            mensagem.classList.remove("campo-invalido");
        }

    });

}
