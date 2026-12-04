const products = [
    {
        id: 1,
        name: "Tenis deportivos Urban",
        category: "Tenis",
        price: 1299,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        tag: "POPULAR"
    },
    {
        id: 2,
        name: "Tenis Street Runner",
        category: "Tenis",
        price: 1499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        tag: "NUEVO"
    },
    {
        id: 3,
        name: "Playera Training",
        category: "Playeras",
        price: 399,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
        tag: "BÁSICO"
    },
    {
        id: 4,
        name: "Playera Sport",
        category: "Playeras",
        price: 449,
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600",
        tag: "NUEVO"
    },
    {
        id: 5,
        name: "Sudadera Essential",
        category: "Sudaderas",
        price: 899,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
        tag: "POPULAR"
    },
    {
        id: 6,
        name: "Sudadera Urban",
        category: "Sudaderas",
        price: 999,
        image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600",
        tag: "NUEVO"
    },
    {
        id: 7,
        name: "Pants Training",
        category: "Pants",
        price: 699,
        image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600",
        tag: "SPORT"
    },
    {
        id: 8,
        name: "Pants Street",
        category: "Pants",
        price: 749,
        image: "https://images.unsplash.com/photo-1506629905607-d9d7c7c6a4f1?w=600",
        tag: "NUEVO"
    }
];

let cart = [];

const productGrid = document.getElementById("productGrid");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

// Mostrar productos
function showProducts(category = "Todos") {
    productGrid.innerHTML = "";

    const filteredProducts = category === "Todos"
        ? products
        : products.filter(product => product.category === category);

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-tag">${product.tag}</span>
            </div>

            <div class="product-info">
                <small>${product.category}</small>
                <h3>${product.name}</h3>

                <div class="product-bottom">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="add-button" data-id="${product.id}">
                        + AGREGAR
                    </button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

// Formato de precio
function formatPrice(price) {
    return price.toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN",
        maximumFractionDigits: 0
    });
}

// Filtros
document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filter.active")?.classList.remove("active");
        button.classList.add("active");
        showProducts(button.dataset.category);
    });
});

// Agregar al carrito
productGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-button");
    if (!button) return;

    const id = Number(button.dataset.id);
    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    button.textContent = "AGREGADO ✓";

    setTimeout(() => {
        button.textContent = "+ AGREGAR";
    }, 900);
});

// Actualizar carrito
function updateCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío.</p>';
    }

    cart.forEach(item => {
        const row = document.createElement("div");
        row.className = "cart-item";

        row.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>${item.quantity} × ${formatPrice(item.price)}</p>
            </div>
            <button class="remove-button" data-id="${item.id}">
                Eliminar
            </button>
        `;

        cartItems.appendChild(row);
    });

    const quantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCount.textContent = quantity;
    cartTotal.textContent = formatPrice(total);
}

// Eliminar productos
cartItems.addEventListener("click", event => {
    const button = event.target.closest(".remove-button");
    if (!button) return;

    const id = Number(button.dataset.id);
    cart = cart.filter(item => item.id !== id);
    updateCart();
});

// Abrir y cerrar carrito
document.getElementById("openCart").addEventListener("click", () => {
    cartOverlay.classList.add("show");
});

document.getElementById("closeCart").addEventListener("click", () => {
    cartOverlay.classList.remove("show");
});

cartOverlay.addEventListener("click", event => {
    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("show");
    }
});

// Botón de continuar
document.getElementById("checkoutButton").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    alert("¡Gracias por visitar STRIDE! Esta es una demostración. Todavía no hay pagos ni pedidos reales.");
});

// Iniciar página
showProducts();
updateCart();