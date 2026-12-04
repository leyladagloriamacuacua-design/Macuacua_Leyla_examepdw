const formulario = document.getElementById("formContacto");
 
if (formulario) {
 
    formulario.addEventListener("submit", function(event) {
 
        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const telefone = document.getElementById("telefone").value;
        const assunto = document.getElementById("assunto").value;
        const mensagem = document.getElementById("mensagem").value;
        const dataNascimento = document.getElementById("dataNascimento").value;


        // Validar nome
        if (nome.trim() === "") {
            event.preventDefault();
            alert("Por favor, introduza o seu nome!");
            return;
        }
 
        // Validar e-mail
        if (!email.includes("@") || !email.includes(".")) {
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
        if (dataNascimento == "") {
            event.preventDefault();
            alert("Por favor, introduza a sua data de nascimento!");
            return;
        }
 
        // Validar mensagem
        if (mensagem.trim() === "") {
            event.preventDefault();
            alert("Por favor, escreva uma mensagem!");
            return;
        }
 
        event.preventDefault();
 
        alert("Mensagem enviada com sucesso!");
 
        formulario.reset();
 
    });
 
}
 
 
// ==================================
// 2. BOTÕES DE CANDIDATURA
// ==================================
 
const botoesCandidatar = document.querySelectorAll(".btn-candidatar");
 
botoesCandidatar.forEach(function(botao) {
 
    // Evento CLICK
    botao.addEventListener("click", function() {
 
        alert("A sua candidatura foi registada com sucesso!");
 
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
