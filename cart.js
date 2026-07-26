let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartDiv = document.getElementById("cart");

function showCart() {
    if (!cartDiv) return;

    cartDiv.innerHTML = "";

    if (cart.length === 0) {
        cartDiv.innerHTML = "<h2>Корзина пуста</h2>";
        return;
    }

    cart.forEach((item, index) => {
        cartDiv.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-info">
                    <h2>${item.name}</h2>
                    <p class="price">${item.price} ₸</p>
                </div>
                <button class="remove-btn" onclick="removeItem(${index})">Удалить</button>
            </div>
        `;
    });
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

showCart();
