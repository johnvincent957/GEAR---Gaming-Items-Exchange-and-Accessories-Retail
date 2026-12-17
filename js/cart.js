
/* ======================================
 GEAR - SHOPPING CART SYSTEM
====================================== */

const CART_KEY = "gearShoppingCart";


/* GET CART DATA */

function getCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem(CART_KEY) || "[]"
        );

        return Array.isArray(savedCart) ? savedCart : [];
    } catch {
        return [];
    }
}


/* SAVE CART DATA */

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}


/* UPDATE CART COUNT */

function updateCartCount() {
    const cart = getCart();

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const countElements = document.querySelectorAll("#cartCount");

    countElements.forEach(element => {
        element.textContent = totalQuantity;
    });
}


/* ADD TO CART */

function addToCart(productId) {
    if (localStorage.getItem("gearLoggedIn") !== "true") {
        window.location.href = "login.html";
        return;
    }

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const cart = getCart();

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
        existingItem.description = product.description;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            description: product.description,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);
}


/* CHANGE PRODUCT QUANTITY */

function changeQuantity(productId, amount) {
    const cart = getCart();

    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += amount;

    const updatedCart = cart.filter(item => item.quantity > 0);

    saveCart(updatedCart);
}


/* REMOVE ITEM */

function removeFromCart(productId) {
    const cart = getCart();

    const updatedCart = cart.filter(
        item => item.id !== productId
    );

    saveCart(updatedCart);
}


/* CART TOTAL */

function getCartTotal() {
    return getCart().reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}


/* DISPLAY SHOPPING CART PAGE */

function displayCartPage() {
    const cartContainer = document.getElementById("cartPageItems");

    if (!cartContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <p class="empty-cart">
                Your shopping cart is empty.
                <br><br>
                <a href="products.html" class="btn">
                    START SHOPPING
                </a>
            </p>
        `;
    } else {
        cartContainer.innerHTML = cart.map(item => `
            <div class="cart-row">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-row-info">

                    <h3>${item.name}</h3>

                    <p class="cart-item-description">
                        ${item.description || (products.find(product => product.id === item.id) || {}).description || "Gaming gear selected for your setup."}
                    </p>

                    <p>${formatPrice(item.price)}</p>

                    <div class="cart-row-controls">

                        <button data-action="decrease"
                                data-id="${item.id}">-</button>

                        <span>${item.quantity}</span>

                        <button data-action="increase"
                                data-id="${item.id}">+</button>

                        <button class="remove-item"
                                data-action="remove"
                                data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>

                    </div>

                </div>

                <strong>
                    ${formatPrice(item.price * item.quantity)}
                </strong>

            </div>
        `).join("");
    }

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const total = getCartTotal();

    document.getElementById("summaryQuantity").textContent =
        totalQuantity;

    document.getElementById("summarySubtotal").textContent =
        formatPrice(total);

    document.getElementById("summaryTotal").textContent =
        formatPrice(total);
}


/* HANDLE CART BUTTONS */

document.addEventListener("click", function(event) {

    const addButton = event.target.closest(".add-cart");

    if (addButton) {
        const productId = Number(addButton.dataset.id);

        addToCart(productId);

        const originalText = addButton.innerHTML;

        addButton.innerHTML = '<i class="fas fa-check"></i> ADDED';
        addButton.disabled = true;

        setTimeout(() => {
            addButton.innerHTML = originalText;
            addButton.disabled = false;
        }, 1000);

        return;
    }

    const cartButton = event.target.closest("[data-action]");

    if (!cartButton) return;

    const productId = Number(cartButton.dataset.id);
    const action = cartButton.dataset.action;

    if (action === "increase") {
        changeQuantity(productId, 1);
    }

    if (action === "decrease") {
        changeQuantity(productId, -1);
    }

    if (action === "remove") {
        removeFromCart(productId);
    }

    displayCartPage();

});


/* CHECKOUT DEMONSTRATION */

const checkoutButton = document.getElementById("checkoutButton");

if (checkoutButton) {
    checkoutButton.addEventListener("click", function() {

        if (localStorage.getItem("gearLoggedIn") !== "true") {
            window.location.href = "login.html";
            return;
        }

        const cart = getCart();

        if (cart.length === 0) {
            alert("Your shopping cart is empty!");
            return;
        }

        const checkoutModal = document.getElementById("checkoutModal");
        const checkoutTotal = document.getElementById("checkoutTotal");

        if (checkoutModal) {
            checkoutTotal.textContent = formatPrice(getCartTotal());
            checkoutModal.classList.add("active");
            document.body.classList.add("modal-open");
        }

    });
}


/* CLOSE CHECKOUT MODAL */

document.addEventListener("click", function(event) {
    if (!event.target.closest("[data-close-checkout]")) return;

    const checkoutModal = document.getElementById("checkoutModal");
    if (checkoutModal) {
        checkoutModal.classList.remove("active");
        document.body.classList.remove("modal-open");
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key !== "Escape") return;

    document.querySelectorAll(".product-modal.active, .checkout-modal.active")
        .forEach(modal => modal.classList.remove("active"));
    document.body.classList.remove("modal-open");
});


/* SUBMIT CHECKOUT DETAILS */

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (localStorage.getItem("gearLoggedIn") !== "true") {
            window.location.href = "login.html";
            return;
        }

        if (!checkoutForm.checkValidity()) {
            checkoutForm.reportValidity();
            return;
        }

        const name = document.getElementById("deliveryName").value.trim();
        const address = document.getElementById("deliveryAddress").value.trim();
        const city = document.getElementById("deliveryCity").value.trim();
        const phone = document.getElementById("deliveryPhone").value.trim();
        const payment = document.getElementById("paymentMethod").value;
        const total = getCartTotal();

        alert(
            "Thank you, " + name + "!\n\n" +
            "Your GEAR order has been placed successfully.\n" +
            "Total: " + formatPrice(total) + "\n" +
            "Payment: " + payment + "\n" +
            "Deliver to: " + address + ", " + city + "\n" +
            "Contact: " + phone
        );

        saveCart([]);
        displayCartPage();
        checkoutForm.reset();

        const checkoutModal = document.getElementById("checkoutModal");
        checkoutModal.classList.remove("active");
        document.body.classList.remove("modal-open");
    });
}


/* INITIALIZE CART */

updateCartCount();
displayCartPage();
