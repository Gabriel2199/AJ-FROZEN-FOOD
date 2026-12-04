// AJ FROZEN FOOD SHOPPING CART

let cart = JSON.parse(localStorage.getItem("ajCart")) || [];

// SAVE CART
function saveCart() {
    localStorage.setItem("ajCart", JSON.stringify(cart));
}

// ADD PRODUCT TO CART
function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    saveCart();
    displayCart();

    alert(product.name + " added to your cart!");
}

// DISPLAY CART
function displayCart() {
    const cartCount = document.querySelector("[data-cart-count]");

    if (cartCount) {
        const totalItems = cart.reduce(
            (sum, item) => sum + item.quantity, 0
        );

        cartCount.textContent = totalItems;
    }
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartItems.innerHTML = cart.map(item => {
            const subtotal = item.price * item.quantity;
            total += subtotal;

            return `
                <div class="cart-item">
                    <h3>${item.name}</h3>
                    <p>GH₵${item.price.toFixed(2)} per kg</p>

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span>${item.quantity} kg</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                    <p>Subtotal: GH₵${subtotal.toFixed(2)}</p>

                    <button onclick="removeFromCart(${item.id})">
                        Remove
                    </button>
                </div>
            `;
        }).join("");
    }

    cartTotal.textContent =
        "Total: GH₵" + total.toFixed(2);
}

// CHANGE QUANTITY
function changeQuantity(productId, amount) {
    const item = cart.find(p => p.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();
    displayCart();
}

// REMOVE PRODUCT
function removeFromCart(productId) {
    cart = cart.filter(p => p.id !== productId);

    saveCart();
    displayCart();
}

// LOAD CART
document.addEventListener("DOMContentLoaded", displayCart);
// OPEN AND CLOSE SLIDING CART

function openCart() {
    document.body.classList.add("cart-open");
    document.getElementById("cart").setAttribute("aria-hidden", "false");
}

function closeCart() {
    document.body.classList.remove("cart-open");
    document.getElementById("cart").setAttribute("aria-hidden", "true");
}

// CART BUTTON EVENTS

document.addEventListener("click", function(event) {
    if (event.target.closest("[data-cart-open]")) {
        openCart();
    }

    if (event.target.closest("[data-cart-close]")) {
        closeCart();
    }
});
// TOAST NOTIFICATION
function toast(message) {
    let notification = document.querySelector(".toast");

    if (!notification) {
        notification = document.createElement("div");
        notification.className = "toast";
        document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.classList.add("show");

    setTimeout(function() {
        notification.classList.remove("show");
    }, 1800);
}
// PRACTICE CHECKOUT
document.addEventListener("click", function(event) {
    if (event.target.closest("[data-checkout]")) {
        if (cart.length === 0) {
            toast("Your cart is empty.");
            return;
        }

        cart = [];
        saveCart();
        displayCart();
        closeCart();

        toast("Thanks! Your order has been placed.");
    }
});
// MOBILE MENU
document.addEventListener("DOMContentLoaded", function() {
    document.querySelectorAll(".nav-toggle").forEach(function(button) {
        button.addEventListener("click", function() {
            const menu = button.parentElement.querySelector(".nav-links");
            menu.classList.toggle("open");
        });
    });
});