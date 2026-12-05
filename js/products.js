
/* ==========================================
GEAR - GAMING ITEMS EXCHANGE
EXPANDED PRODUCT DATABASE
========================================== */

const products = [

    // GAMING KEYBOARDS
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
        name: "Wireless Gaming Keyboard",
        category: "Keyboard",
        price: 3299,
        description: "Wireless keyboard with customizable RGB lighting.",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
    },
    {
        id: 3,
        name: "Compact 60% Keyboard",
        category: "Keyboard",
        price: 1899,
        description: "Space-saving compact mechanical keyboard.",
        image: "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=600"
    },

    // GAMING MICE
    {
        id: 4,
        name: "RGB Gaming Mouse",
        category: "Mouse",
        price: 1299,
        description: "High-precision gaming mouse with RGB lighting.",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"
    },
    {
        id: 5,
        name: "Wireless Gaming Mouse",
        category: "Mouse",
        price: 2199,
        description: "Lightweight wireless mouse for competitive gaming.",
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600"
    },
    {
        id: 6,
        name: "Ergonomic Gaming Mouse",
        category: "Mouse",
        price: 1599,
        description: "Comfortable mouse designed for extended gameplay.",
        image: "https://images.unsplash.com/photo-1613141412501-9012977f1969?w=600"
    },

    // HEADSETS
    {
        id: 7,
        name: "RGB Gaming Headset",
        category: "Headset",
        price: 1899,
        description: "Gaming headset with immersive stereo sound.",
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600"
    },
    {
        id: 8,
        name: "Wireless Gaming Headset",
        category: "Headset",
        price: 2999,
        description: "Wireless headset with comfortable ear cushions.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 9,
        name: "Noise-Cancelling Headset",
        category: "Headset",
        price: 3499,
        description: "Headset designed to reduce background noise.",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600"
    },

    // MONITORS
    {
        id: 10,
        name: "24-inch Gaming Monitor",
        category: "Monitor",
        price: 8999,
        description: "Full HD gaming monitor for everyday gaming.",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600"
    },
    {
        id: 11,
        name: "Curved Gaming Monitor",
        category: "Monitor",
        price: 12999,
        description: "Curved display for an immersive experience.",
        image: "https://images.unsplash.com/photo-1523755231516-e43fd2e8dca5?w=600"
    },

    // CONSOLE ACCESSORIES
    {
        id: 12,
        name: "Wireless Gaming Controller",
        category: "Controller",
        price: 1599,
        description: "Wireless controller with ergonomic design.",
        image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600"
    },
    {
        id: 13,
        name: "RGB Controller Stand",
        category: "Controller",
        price: 899,
        description: "Display stand with RGB lighting.",
        image: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=600"
    },
    {
        id: 14,
        name: "Controller Charging Dock",
        category: "Controller",
        price: 1199,
        description: "Convenient charging station for controllers.",
        image: "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=600"
    },

    // GAMING ACCESSORIES
    {
        id: 15,
        name: "Extended Gaming Mouse Pad",
        category: "Accessories",
        price: 499,
        description: "Large smooth surface for keyboard and mouse.",
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600"
    },
    {
        id: 16,
        name: "RGB Gaming Mouse Pad",
        category: "Accessories",
        price: 799,
        description: "Mouse pad with customizable RGB edges.",
        image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=600"
    },
    {
        id: 17,
        name: "Gaming Desk Lamp",
        category: "Accessories",
        price: 699,
        description: "LED lighting for your gaming setup.",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
    },
    {
        id: 18,
        name: "Gaming Desk Organizer",
        category: "Accessories",
        price: 599,
        description: "Keep your gaming desk clean and organized.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    },

    // STREAMING EQUIPMENT
    {
        id: 19,
        name: "USB Gaming Microphone",
        category: "Streaming",
        price: 2199,
        description: "USB microphone for streaming and voice recording.",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600"
    },
    {
        id: 20,
        name: "HD Streaming Webcam",
        category: "Streaming",
        price: 1799,
        description: "HD webcam for online gaming and streaming.",
        image: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=600"
    },
    {
        id: 21,
        name: "RGB Ring Light",
        category: "Streaming",
        price: 999,
        description: "Lighting equipment for gaming content creators.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
    },
    {
        id: 22,
        name: "Microphone Boom Arm",
        category: "Streaming",
        price: 899,
        description: "Adjustable microphone support arm.",
        image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600"
    },

    // PC COMPONENTS
    {
        id: 23,
        name: "Gaming Graphics Card",
        category: "PC Components",
        price: 18999,
        description: "Dedicated graphics card for gaming computers.",
        image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600"
    },
    {
        id: 24,
        name: "Gaming RAM 16GB",
        category: "PC Components",
        price: 2499,
        description: "High-performance memory for gaming PCs.",
        image: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600"
    },
    {
        id: 25,
        name: "1TB SSD Storage",
        category: "PC Components",
        price: 3299,
        description: "Fast solid-state storage for games and files.",
        image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600"
    },
    {
        id: 26,
        name: "RGB Gaming PC Case",
        category: "PC Components",
        price: 4599,
        description: "Gaming PC case with RGB lighting and airflow.",
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600"
    },

    // GAMING FURNITURE
    {
        id: 27,
        name: "Ergonomic Gaming Chair",
        category: "Gaming Furniture",
        price: 5999,
        description: "Comfortable chair for long gaming sessions.",
        image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600"
    },
    {
        id: 28,
        name: "Gaming Computer Desk",
        category: "Gaming Furniture",
        price: 4999,
        description: "Spacious desk designed for gaming setups.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    },

    // SPEAKERS AND COOLING
    {
        id: 29,
        name: "RGB Gaming Speakers",
        category: "Audio",
        price: 1499,
        description: "Desktop speakers with immersive audio.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        id: 30,
        name: "RGB Cooling Fan",
        category: "PC Components",
        price: 799,
        description: "Cooling fan with customizable RGB lighting.",
        image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=600"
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


/* HOME PAGE FEATURED PRODUCTS */

const featuredContainer =
    document.getElementById("featuredProducts");

if (featuredContainer) {
    featuredContainer.innerHTML = products
        .slice(0, 4)
        .map(createProductCard)
        .join("");
}


/* PRODUCTS PAGE */

const productGrid =
    document.getElementById("productGrid");

function displayProducts(items) {

    if (!productGrid) return;

    if (items.length === 0) {
        productGrid.innerHTML = `
            <p class="no-products">
                No products found.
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

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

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
