// Пример данных (в реальном проекте они приходят из LocalStorage)
let cart = JSON.parse(localStorage.getItem('kicksVerseCart')) || [
    { id: 1, name: "Jordan Retro High", price: 450, img: "https://via.placeholder.com/120" },
    { id: 2, name: "Yeezy Boost 350", price: 920, img: "https://via.placeholder.com/120" }
];

const container = document.getElementById('cart-items-container');
const totalPriceEl = document.getElementById('total-price');
const finalPriceEl = document.getElementById('final-price');

function renderCart() {
    container.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = '<p>Ваша корзина пуста</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            container.innerHTML += `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="item-info">
                        <h4>${item.name}</h4>
                        <p class="item-price">${item.price} BYN</p>
                        <button class="remove-btn" onclick="removeItem(${index})">Удалить</button>
                    </div>
                </div>
            `;
        });
    }

    totalPriceEl.innerText = `${total} BYN`;
    finalPriceEl.innerText = `${total} BYN`;
    
    // Сохраняем актуальное состояние
    localStorage.setItem('kicksVerseCart', JSON.stringify(cart));
}

function removeItem(index) {
    cart.splice(index, 1); // Удаляем элемент из массива
    renderCart(); // Перерисовываем корзину
}

// Инициализация при загрузке
renderCart();