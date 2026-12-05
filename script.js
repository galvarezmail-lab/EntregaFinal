document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // SELECTOR DE VISIÓN NOCTURNA / MODO CLARO
    // ==========================================
    const themeToggleBtn = document.getElementById("theme-toggle");

    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        const isLight = document.body.classList.contains("light-mode");
        themeToggleBtn.innerHTML = isLight
            ? '<i class="fa-solid fa-moon"></i> Modo Nocturno'
            : '<i class="fa-solid fa-sun"></i> Modo Claro';
    });

    // ==========================================
    // FILTRADO DE PRODUCTOS POR CATEGORÍA
    // ==========================================
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const selectedCategory = btn.getAttribute("data-category");

            productCards.forEach((card) => {
                const cardCategory = card.getAttribute("data-category");
                if (selectedCategory === "todos" || selectedCategory === cardCategory) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // ==========================================
    // CARRITO DE COMPRAS
    // ==========================================
    let cart = [];

    const cartToggleBtn = document.getElementById("cart-toggle");
    const closeCartBtn = document.getElementById("close-cart");
    const cartDrawer = document.getElementById("cart-drawer");
    const cartOverlay = document.getElementById("cart-overlay");
    const cartCountEl = document.getElementById("cart-count");
    const cartItemsContainer = document.getElementById("cart-items-container");
    const cartFooter = document.getElementById("cart-footer");
    const cartTotalEl = document.getElementById("cart-total");
    const checkoutBtn = document.getElementById("checkout-btn");
    const orderSuccessMsg = document.getElementById("order-success-msg");
    const toastNotification = document.getElementById("toast-notification");
    const buyButtons = document.querySelectorAll(".btn-comprar");

    let toastTimeout;

    // Formatear moneda en pesos argentinos (por ejemplo $100.000)
    function formatPrice(value) {
        return "$" + value.toLocaleString("es-AR");
    }

    // Mostrar notificación temporal
    function showToast(productName) {
        toastNotification.textContent = `✓ "${productName}" agregado al carrito`;
        toastNotification.classList.add("show");
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toastNotification.classList.remove("show");
        }, 2200);
    }

    // Abrir y cerrar carrito
    function openCart() {
        cartDrawer.classList.add("open");
        cartOverlay.classList.add("open");
    }

    function closeCart() {
        cartDrawer.classList.remove("open");
        cartOverlay.classList.remove("open");
        // Ocultar mensaje de compra exitosa al cerrar el carrito
        orderSuccessMsg.classList.add("hidden");
    }

    cartToggleBtn.addEventListener("click", openCart);
    closeCartBtn.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);

    // Renderizar el contenido del carrito
    function renderCart() {
        const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
        cartCountEl.textContent = totalItems;

        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Carrito vacio</p>`;
            cartFooter.classList.add("hidden");
            return;
        }

        // Ocultar mensaje de compra exitosa si se agregan nuevos productos
        orderSuccessMsg.classList.add("hidden");
        cartFooter.classList.remove("hidden");

        let grandTotal = 0;

        cart.forEach((item) => {
            const subtotal = item.price * item.quantity;
            grandTotal += subtotal;

            const itemEl = document.createElement("div");
            itemEl.classList.add("cart-item");
            itemEl.innerHTML = `
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${formatPrice(subtotal)}</div>
                    <div class="cart-qty-controls">
                        <button type="button" class="qty-btn decrease-btn" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button type="button" class="qty-btn increase-btn" data-id="${item.id}">+</button>
                    </div>
                </div>
                <button type="button" class="delete-item-btn" data-id="${item.id}" title="Eliminar producto">🗑️</button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartTotalEl.textContent = formatPrice(grandTotal);

        // Eventos para botones +, - y tarrito de basura
        document.querySelectorAll(".increase-btn").forEach((btn) => {
            btn.addEventListener("click", () => updateQuantity(btn.dataset.id, 1));
        });

        document.querySelectorAll(".decrease-btn").forEach((btn) => {
            btn.addEventListener("click", () => updateQuantity(btn.dataset.id, -1));
        });

        document.querySelectorAll(".delete-item-btn").forEach((btn) => {
            btn.addEventListener("click", () => removeItem(btn.dataset.id));
        });
    }

    // Agregar producto al hacer clic en "Comprar"
    buyButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const card = button.closest(".product-card");
            const id = card.dataset.id;
            const name = card.dataset.name;
            const price = parseInt(card.dataset.price, 10);
            // Toma el src real de la imagen visible de la tarjeta para evitar enlaces rotos
            const imgElement = card.querySelector(".product-img img");
            const img = imgElement ? imgElement.getAttribute("src") : card.dataset.img;

            const existingItem = cart.find((item) => item.id === id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, img, quantity: 1 });
            }

            renderCart();
            showToast(name);
        });
    });

    // Incrementar o decrementar cantidad
    function updateQuantity(id, change) {
        const itemIndex = cart.findIndex((item) => item.id === id);
        if (itemIndex === -1) return;

        cart[itemIndex].quantity += change;

        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }

        renderCart();
    }

    // Eliminar producto directamente con el icono de trash icon
    function removeItem(id) {
        cart = cart.filter((item) => item.id !== id);
        renderCart();
    }

    // Finalizar compra y generar número aleatorio entre 1000 y 3500
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) return;

        const orderNumber = Math.floor(Math.random() * (3500 - 1000 + 1)) + 1000;

        cart = [];
        renderCart();

        orderSuccessMsg.textContent = `¡Compra realizada con éxito!. Confirmamos tu pedido #${orderNumber}. Gracias por elegirnos.`;
        orderSuccessMsg.classList.remove("hidden");
    });
});