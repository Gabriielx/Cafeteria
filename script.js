/* ============================================
   PARENTELA CASA DE PÃES - SCRIPT.JS
   ============================================ */

// Carrinho de compras
let cart = [];

// ============================================
// MENU MOBILE
// ============================================
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Fechar menu ao clicar em um link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-menu').classList.remove('active');
    });
});

// ============================================
// HEADER SCROLL EFFECT
// ============================================
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
    }
});

// ============================================
// ACTIVE NAV LINK ON SCROLL
// ============================================
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// CARRINHO DE COMPRAS
// ============================================
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
    document.body.style.overflow = cartSidebar.classList.contains('active') ? 'hidden' : '';
}

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCartUI();

    // Feedback visual
    const btn = event.currentTarget;
    const originalContent = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i>';
    btn.style.background = '#25d366';

    setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.style.background = '';
    }, 1000);

    // Abrir carrinho automaticamente
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    if (!cartSidebar.classList.contains('active')) {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        updateCartUI();
    }
}

function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = 'R$ ' + totalPrice.toFixed(2).replace('.', ',');

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-basket"></i>
                <p>Seu carrinho está vazio</p>
                <span>Adicione itens do cardápio</span>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span>R$ ${item.price.toFixed(2).replace('.', ',')}</span>
                </div>
                <div class="cart-item-qty">
                    <button onclick="updateQuantity(${index}, -1)"><i class="fas fa-minus"></i></button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${index}, 1)"><i class="fas fa-plus"></i></button>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `).join('');
    }
}

function finalizarPedido() {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio! Adicione itens antes de finalizar o pedido.');
        return;
    }

    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    let message = '*🥖 PEDIDO - PARENTELA CASA DE PÃES*\n';
    message += '===========================\n\n';

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        message += `• ${item.name}\n`;
        message += `  Qtd: ${item.quantity} x R$ ${item.price.toFixed(2).replace('.', ',')} = R$ ${subtotal.toFixed(2).replace('.', ',')}\n\n`;
    });

    message += '===========================\n';
    message += `*TOTAL: R$ ${totalPrice.toFixed(2).replace('.', ',')}*\n\n`;
    message += 'Endereço de entrega: [INFORMAR]\n';
    message += 'Forma de pagamento: [INFORMAR]\n\n';
    message += 'Obrigado pela preferência! 🙏';

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5561999999999?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
}

// ============================================
// LOGIN MODAL
// ============================================
function openLogin() {
    const loginModal = document.getElementById('loginModal');
    const loginOverlay = document.getElementById('loginOverlay');
    loginModal.classList.add('active');
    loginOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLogin() {
    const loginModal = document.getElementById('loginModal');
    const loginOverlay = document.getElementById('loginOverlay');
    loginModal.classList.remove('active');
    loginOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const senha = document.getElementById('loginSenha').value;

    // Simulação de login
    alert(`Bem-vindo! Login realizado com sucesso.\nE-mail: ${email}`);
    closeLogin();

    // Atualizar botão de login
    const btnLogin = document.querySelector('.btn-login');
    btnLogin.innerHTML = '<i class="fas fa-user-check"></i> Olá, Cliente';
    btnLogin.onclick = function() {
        if (confirm('Deseja sair da sua conta?')) {
            btnLogin.innerHTML = '<i class="fas fa-user"></i> Login';
            btnLogin.onclick = openLogin;
        }
    };
}

// Fechar modal com ESC
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLogin();
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar.classList.contains('active')) {
            toggleCart();
        }
    }
});

// ============================================
// FILTRO DO CARDÁPIO
// ============================================
function filterCardapio(categoria) {
    const items = document.querySelectorAll('.cardapio-item');
    const tabs = document.querySelectorAll('.tab-btn');

    // Atualizar tabs
    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('onclick').includes(categoria)) {
            tab.classList.add('active');
        }
    });

    // Filtrar items
    items.forEach(item => {
        if (categoria === 'todos' || item.dataset.categoria === categoria) {
            item.classList.remove('hidden');
            item.style.animation = 'fadeInUp 0.5s ease';
        } else {
            item.classList.add('hidden');
        }
    });
}

// ============================================
// SMOOTH SCROLL PARA LINKS INTERNOS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.getElementById('header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// ANIMAÇÃO DE ENTRADA AO SCROLL
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animação em elementos
const animatedElements = document.querySelectorAll('.cardapio-item, .feature, .info-card, .galeria-item');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// HERO SCROLL DOWN
// ============================================
document.querySelector('.hero-scroll').addEventListener('click', () => {
    const sobreSection = document.getElementById('sobre');
    const headerHeight = document.getElementById('header').offsetHeight;
    window.scrollTo({
        top: sobreSection.offsetTop - headerHeight,
        behavior: 'smooth'
    });
});

// ============================================
// GALERIA LIGHTBOX (simples)
// ============================================
document.querySelectorAll('.galeria-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.9);
            z-index: 5000;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            animation: fadeIn 0.3s ease;
        `;

        const imgClone = document.createElement('img');
        imgClone.src = img.src;
        imgClone.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            border-radius: 10px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.5);
        `;

        overlay.appendChild(imgClone);
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';

        overlay.addEventListener('click', () => {
            overlay.remove();
            document.body.style.overflow = '';
        });
    });
});

// ============================================
// INICIALIZAÇÃO
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🥖 Parentela Casa de Pães - Site carregado com sucesso!');
});
