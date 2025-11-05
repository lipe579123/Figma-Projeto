// script.js

// 1. Defina as credenciais corretas
const EMAIL_CORRETO = "user@apes.com";
const SENHA_CORRETA = "12345";
const DESTINO_URL = "destino.html"; // URL da sua segunda tela

// 2. Seleciona o formulário e o elemento de erro no HTML
const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('errorMessage');

// 3. Adiciona um "ouvinte" para o evento de submissão do formulário
form.addEventListener('submit', function(event) {
    // Previne o comportamento padrão do formulário (que seria recarregar a página)
    event.preventDefault();

    // Limpa mensagens de erro anteriores
    errorMessage.textContent = '';

    // Obtém os valores digitados pelo usuário
    const email = emailInput.value.trim();
    const senha = passwordInput.value.trim();

    // 4. Lógica de Validação
    if (email === EMAIL_CORRETO && senha === SENHA_CORRETA) {
        // Credenciais CORRETAS: Redireciona para a próxima tela
        window.location.href = DESTINO_URL;
    } else {
        // Credenciais INCORRETAS: Exibe mensagem de erro
        errorMessage.textContent = "Email ou senha incorretos. Tente novamente.";
    }
});