
// ==========================================
// 1. FORMULÁRIO DE CONTACTO
// ==========================================

const formulario = document.getElementById("formContacto");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const assunto = document.getElementById("assunto").value;
        const mensagem = document.getElementById("mensagem").value.trim();
        const dataNascimento = document.getElementById("dataNascimento").value;

        // Validar nome
        if (nome === "") {
            event.preventDefault();
            alert("Por favor, introduza o seu nome!");
            return;
        }

        // Validar e-mail
        const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoEmail.test(email)) {
            event.preventDefault();
            alert("Por favor, introduza um e-mail válido!");
            return;
        }

        // Validar telefone
        if (!/^\d{9}$/.test(telefone)) {
            event.preventDefault();
            alert("O telefone deve ter exactamente 9 dígitos!");
            return;
        }

        // Validar assunto
        if (assunto === "") {
            event.preventDefault();
            alert("Por favor, seleccione um assunto!");
            return;
        }

        // Validar data de nascimento
        if (dataNascimento === "") {
            event.preventDefault();
            alert("Por favor, introduza a sua data de candidatura!");
            return;
        }

        // Validar mensagem
        if (mensagem === "") {
            event.preventDefault();
            alert("Por favor, escreva uma mensagem!");
            return;
        }

        alert("Dados validados com sucesso!");

    });

}


// ==========================================
// 2. BOTÕES DE CANDIDATURA
// ==========================================

const botoesCandidatar = document.querySelectorAll(".btn-candidatar");

botoesCandidatar.forEach(function(botao) {

    // Evento CLICK
    botao.addEventListener("click", function() {

        alert("Para concluir a candidatura, preencha o formulário de contacto!");

    });

    // Evento MOUSEOVER
    botao.addEventListener("mouseover", function() {

        botao.style.backgroundColor = "orange";

    });

    // Evento MOUSEOUT
    botao.addEventListener("mouseout", function() {

        botao.style.backgroundColor = "#123b70";

    });

});
