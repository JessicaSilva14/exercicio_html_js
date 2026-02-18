// Selecionando os elementos do DOM
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const btnEntrar = document.getElementById('btnEntrar');

// Adicionando o evento de submissão ao formulário
loginForm.addEventListener('submit', function(event) {
    // 1. Impede o comportamento padrão de recarregar a página
    event.preventDefault();

    // 2. Captura os valores dos inputs
    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    // 3. Validação simples de campos vazios
    if (emailValue === '' || passwordValue === '') {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    // 4. Simulação de lógica de autenticação
    // Em um sistema real, aqui você faria uma requisição fetch() para o servidor
    if (emailValue === "admin@teste.com" && passwordValue === "123456") {
        alert("Login realizado com sucesso! Bem-vindo.");
        console.log("Autenticado como:", emailValue);
        // window.location.href = "dashboard.html"; // Redirecionamento
    } else {
        alert("Usuário ou senha incorretos.");
        passwordInput.value = ''; // Limpa a senha em caso de erro
    }
});