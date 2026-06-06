// Seleciona os elementos do DOM
const modal = document.getElementById('cart-modal');
const openCartBtn = document.getElementById('open-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');

// Função para abrir o popup
openCartBtn.addEventListener('click', () => {
    modal.style.display = 'block';
});

// Função para fechar o popup ao clicar no 'X'
closeCartBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Função para fechar o popup se o usuário clicar fora da caixa branca
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});