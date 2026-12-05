
// ==========================================
// 1. FORMULÁRIO DE CONTACTO
// ==========================================

const formulario = document.getElementById("formContacto");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        // Impedir envio automático
        event.preventDefault();

        // Recolher os valores dos campos
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const assunto = document.getElementById("assunto").value;
        const mensagem = document.getElementById("mensagem").value.trim();
        const dataNascimento = document.getElementById("dataNascimento").value;

        // Validar nome
        if (nome === "") {
            alert("Por favor, introduza o seu nome!");
            return;
        }

        // Validar e-mail
        const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoEmail.test(email)) {
            alert("Por favor, introduza um e-mail válido!");
            return;
        }

        // Validar telefone
        if (!/^\d{9}$/.test(telefone)) {
            alert("O telefone deve ter exactamente 9 dígitos!");
            return;
        }

        // Validar assunto
        if (assunto === "") {
            alert("Por favor, seleccione um assunto!");
            return;
        }

        // Validar data de nascimento
        if (dataNascimento === "") {
            alert("Por favor, introduza a sua data de nascimento!");
            return;
        }

        // Validar mensagem
        if (mensagem === "") {
            alert("Por favor, escreva uma mensagem!");
            return;
        }

        // Confirmar validação
        alert("Formulário validado com sucesso!");

        // Limpar formulário
        formulario.reset();

    });

}


// ==========================================
// 2. BOTÕES DE CANDIDATURA
// ==========================================

const botoesCandidatar = document.querySelectorAll(".btn-candidatar");

botoesCandidatar.forEach(function(botao) {

    // Evento de clique
    botao.addEventListener("click", function() {

        alert("Para concluir a candidatura, preencha o formulário de contacto!");

    });

    // Quando o rato passa sobre o botão
    botao.addEventListener("mouseover", function() {

        botao.style.backgroundColor = "orange";

    });

    // Quando o rato sai do botão
    botao.addEventListener("mouseout", function() {

        botao.style.backgroundColor = "#123b70";

    });

});
