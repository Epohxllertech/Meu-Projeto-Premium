
// Lógica de navegação da página principal
function irParaLogin() {
    window.location.href = 'login.html'; // Agora ele vai para a tela de login primeiro
}


// Efeito de scroll suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

console.log("Sistemas Premium carregados com sucesso! 🚀");
