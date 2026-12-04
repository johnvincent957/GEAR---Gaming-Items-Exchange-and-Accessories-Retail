
/* ======================================
GEAR - PRODUCT DATABASE
====================================== */

const products = [
    {
        id: 1,
        name: "Mechanical Gaming Keyboard",
        category: "Keyboard",
        price: 2499,
        description: "RGB mechanical keyboard with responsive keys.",
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600"
    },
    {
        id: 2,
        name: "RGB Gaming Mouse",
        category: "Mouse",
        price: 1299,
        description: "High-precision mouse with RGB lighting.",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"
    },
    {
        id: 3,
        name: "Gaming Headset",
        category: "Headset",
        price: 1899,
        description: "Comfortable headset with immersive sound.",
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600"
    },
    {
        id: 4,
        name: "Gaming Monitor",
        category: "Monitor",
        price: 8999,
        description: "High-quality display for smooth gaming.",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600"
    },
    {
        id: 5,
        name: "Gaming Controller",
        category: "Accessories",
        price: 1599,
        description: "Ergonomic controller for comfortable gameplay.",
        image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600"
    },
    {
        id: 6,
        name: "Gaming Mouse Pad",
        category: "Accessories",
        price: 499,
        description: "Smooth mouse pad for precise movement.",
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600"
    },
    {
        id: 7,
        name: "Gaming Microphone",
        category: "Accessories",
        price: 2199,
        description: "Clear audio for streaming and gaming.",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600"
    },
    {
        id: 8,
        name: "Gaming Chair",
        category: "Accessories",
        price: 5999,
        description: "Comfortable chair for long gaming sessions.",
        image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600"
    }
];


/* FORMAT PRICE */

function formatPrice(price) {
    return "₱" + price.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}


/* CREATE PRODUCT CARD */

function createProductCard(product) {
    return `
        <div class="product-card">

            <img src="${product.image}"
                alt="${product.name}"
                loading="lazy">

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-bottom">

                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                    <button class="add-cart"
                            data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i> ADD
                    </button>

                </div>

            </div>
        </div>
    `;
}


/* DISPLAY FEATURED PRODUCTS ON HOME PAGE */

const featuredContainer = document.getElementById("featuredProducts");

if (featuredContainer) {
    featuredContainer.innerHTML = products
        .slice(0, 4)
        .map(createProductCard)
        .join("");
}


/* DISPLAY ALL PRODUCTS */

const productGrid = document.getElementById("productGrid");

function displayProducts(items) {
    if (!productGrid) return;

    if (items.length === 0) {
        productGrid.innerHTML = `
            <p class="no-products">
                No products found. Try another search.
            </p>
        `;
        return;
    }

    productGrid.innerHTML = items
        .map(createProductCard)
        .join("");
}

if (productGrid) {
    displayProducts(products);
}


/* SEARCH AND CATEGORY FILTER */

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function filterProducts() {
    if (!productGrid) return;

    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filtered = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterProducts);
}
