// Функция входа на сайт с заставочной страницы
function enterSite() {
    const splash = document.getElementById('splash-screen');
    splash.style.opacity = '0';
    setTimeout(() => {
        splash.style.display = 'none';
    }, 800);
}

// Вызываем функцию при загрузке страницы
document.addEventListener('DOMContentLoaded', updateCartCounter);

// Функция для обновления счетчика на главной странице
function updateCartCounter() {
    const cart = JSON.parse(localStorage.getItem('kicksVerseCart')) || [];
    const countElement = document.getElementById('cart-count');
    
    if (cart.length > 0) {
        countElement.textContent = cart.length;
        countElement.style.display = 'block';
    } else {
        countElement.style.display = 'none';
    }
}

// Обновляем функцию добавления (добавьте вызов счетчика в конец)
function addToCart(name, price, img) {
    let cart = JSON.parse(localStorage.getItem('kicksVerseCart')) || [];
    cart.push({ name, price, img });
    localStorage.setItem('kicksVerseCart', JSON.stringify(cart));
    
    updateCartCounter(); // Обновляем цифру на иконке
    alert('Кроссовки добавлены!');
}

// Продвинутая фильтрация товаров
const filterButtons = document.querySelectorAll('.filter-btn');
const products = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Смена активной кнопки
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const category = button.getAttribute('data-category');

        products.forEach(product => {
            if (category === 'all' || product.getAttribute('data-category') === category) {
                product.style.display = 'block';
                setTimeout(() => product.style.opacity = '1', 10);
            } else {
                product.style.display = 'none';
                product.style.opacity = '0';
            }
        });
    });
});

// Открытие/Закрытие Личного кабинета
const modal = document.getElementById("account-modal");
const accountBtn = document.querySelector(".nav-icons span:first-child"); // Первый span "ЛК"
const closeBtn = document.querySelector(".close-modal");

accountBtn.onclick = function() {
    modal.style.display = "block";
}

closeBtn.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function addToCart(name, price, img) {
    let currentCart = JSON.parse(localStorage.getItem('kicksVerseCart')) || [];
    currentCart.push({ name, price, img });
    localStorage.setItem('kicksVerseCart', JSON.stringify(currentCart));
    alert('Товар добавлен в корзину!');
}


