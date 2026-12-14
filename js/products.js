
/* ==========================================
GEAR - GAMING ITEMS EXCHANGE
EXPANDED PRODUCT DATABASE
========================================== */

const products = [

    // GAMING KEYBOARDS
    {
        id: 1,
        name: "Mechanical Gaming Keyboard",
        category: "Keyboards",
        price: 2499,
        description: "RGB mechanical keyboard with responsive keys.",
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600"
    },
    {
        id: 2,
        name: "Wireless Gaming Keyboard",
        category: "Keyboards",
        price: 3299,
        description: "Wireless keyboard with customizable RGB lighting.",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
    },
    {
        id: 3,
        name: "Compact 60% Keyboard",
        category: "Keyboards",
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
        name: "MSI G32C4X 32",
        category: "Monitor",
        price: 12999,
        description: "Curved display for an immersive experience, 250Hz, FHD, 1ms, VA Curved Gaming monitor",
        image: "https://pcbuilderqatar.com/cdn/shop/files/msi-g32c4x-32-250hz-fhd-1ms-va-curved-gaming-monitor-pc-builder-qatar-best-pc-gaming-store-in-qatar-1.png?v=1736749590&width=540"
    },

    // CONSOLE ACCESSORIES
    {
        id: 12,
        name: "Wireless Gaming Controller",
        category: "Controllers",
        price: 599,
        description: "Wireless controller with ergonomic design.",
        image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600"
    },
    {
        id: 13,
        name: "RGB Controller Stand",
        category: "Controllers",
        price: 899,
        description: "Display stand with RGB lighting.",
        image: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=600"
    },
    {
        id: 14,
        name: "Controller Charging Dock",
        category: "Controllers",
        price: 599,
        description: "Convenient charging station for controllers.",
        image: "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=600"
    },

    // GAMING ACCESSORIES
    {
        id: 15,
        name: "HAVIT 4-in-1 Wired Gaming Combo RGB Backlit Keyboard",
        category: "Accessories",
        price: 1380,
        description: "Large smooth surface for keyboard and mouse.",
        image: "https://pcbuilderqatar.com/cdn/shop/files/b_2e642e48-8b7f-4386-b391-86d18f01a223.png?v=1771166900&width=540"
    },
    {
        id: 16,
        name: "RGB Gaming Mouse Pad",
        category: "Accessories",
        price: 898,
        description: "Mouse pad with customizable RGB edges.",
        image: "https://pcbuilderqatar.com/cdn/shop/files/Untitled-1_bc96fe97-e07c-4e8e-b542-f92f149f3a9d.png?v=1750101326"
    },
    {
        id: 17,
        name: "Gaming Desk Lamp",
        category: "Accessories",
        price: 4300,
        description: "LED lighting for your gaming setup.",
        image: "https://pcbuilderqatar.com/cdn/shop/files/0101_c45e9c6d-9c42-45c8-86df-14b261c1f0cc.png?v=1776356972&width=540"
    },
    {
        id: 18,
        name: "ROG Mouse Pad Rgb3, 400x900x4mm Mousepad",
        category: "Accessories",
        price: 2400,
        description: "Keep your gaming desk clean and organized.",
        image: "https://pcbuilderqatar.com/cdn/shop/files/Screenshot_2024-11-03_234045.png?v=1750103821&width=540"
    },

    // STREAMING EQUIPMENT
    {
        id: 19,
        name: "FIFINE AmpliGame ",
        category: "Streaming",
        price: 5500,
        description: "USB microphone for streaming and voice recording,also AM8 XLR/USB Dynamic Microphone for PC Computer Gaming Streaming Mic with RGB Light",
        image: "https://pcbuilderqatar.com/cdn/shop/files/Untitled-1_0af35101-6a7a-4a66-8620-d7fbd9905e0b.png?v=1736754108&width=540"
    },
    {
        id: 20,
        name: "Razer Kiyo V2 X 2K ",
        category: "Streaming",
        price: 6995,
        description: "HD webcam for online gaming and streaming,also has (1440p) 60FPS Streaming Webcam Auto Focus",
        image: "https://pcbuilderqatar.com/cdn/shop/files/Screenshot_2026-04-17_163928.png?v=1776433448&width=540"
    },
    {
        id: 21,
        name: "Lian Li Strimer",
        category: "Streaming",
        price: 4482.04,
        description: "Lighting equipment for gaming content creators and 24 Pin Plus V2 Power Extension Cable with RGB LED Controller.",
        image: "https://pcbuilderqatar.com/cdn/shop/products/lian-li-strimer-24-pin-plus-v2-power-extension-cable-with-rgb-led-controller-pc-builder-qatar-best-pc-gaming-store-in-qatar-1.webp?v=1736744542&width=540"
    },
    {
        id: 22,
        name: "Ezcap333 Game Link Raw 4K Video Game Capture USB3.0",
        category: "Streaming",
        price: 3679,
        description: "Adjustable microphone support arm.",
        image: "https://pcbuilderqatar.com/cdn/shop/files/igiyguog.png?v=1768150858&width=540"
    },

    // PC COMPONENTS
    {
        id: 23,
        name: "GALAX GeForce RTX 5070 ",
        category: "PC Components",
        price: 142600,
        description: "Dedicated graphics card for gaming computers and 1-Click OC Graphics Card, 12GB GDDR7 192-Bit Memory, 2527MHz Boost Clock, 6144 CUDA Cores, 28 Gbps Memory Speed, PCI-Express 5.0",
        image: "https://pcbuilderqatar.com/cdn/shop/files/af1fef2a5a2b42db132a8e16cc622f13-hi.jpg?v=1769687923&width=540"
    },
    {
        id: 24,
        name: "Addlink Spider X5 ",
        category: "PC Components",
        price: 12811.60,
        description: "High-performance memory for gaming PCs it has 16GB DDR5 6000MHz CL38 RGB Gaming RAM, XMP 3.0 and EXPO, Black Heatsink",
        image: "https://pcbuilderqatar.com/cdn/shop/files/AddlinkSpiderX5.jpg?v=1790277830&width=540"
    },
    {
        id: 25,
        name: "Kingston SSD 1TB NV3 M.2 UP TO 6,000 PCIe 4.0 NVMe M.2 SSD",
        category: "PC Components",
        price: 12500,
        description: "Fast solid-state storage for games and files also for editing.",
        image: "https://pcbuilderqatar.com/cdn/shop/files/Untitled-1_2d94435d-d6bf-4cca-a4b7-215a544b715e.png?v=1750104047&width=540"
    },
    {
        id: 26,
        name: "Twisted Minds Bullet-07 Mid Tempered Glass ",
        category: "PC Components",
        price: 8323.70,
        description: "Gaming PC case with RGB lighting and airflow,Mid Tower ATX Gaming PC Case, Pre Installed 4x 120mm ARGB Fans, Up to 360mm AIO, 3.5″ HDD* 2+2.5″ SSD* 2 Drive Support, USB 3.0+USB-C, White",
        image: "https://pcbuilderqatar.com/cdn/shop/files/7e38f5302f7eb5b945e1a5c69c6491fe-hi.jpg?v=1751552947&width=540"
    },
    {
        id: 27,
        name: "ASUS Prime 750W Gold ",
        category: "PC Components",
        price: 7795,
        description: "Dedicated graphics card for gaming computers,(750 Watt, ATX 3.0 Compatible, Fully Modular Power Supply",
        image: "https://pcbuilderqatar.com/cdn/shop/files/12_72481223-4bb8-4802-8603-c18af23ffc29.webp?v=1776296937&width=540"
    },

    // GAMING FURNITURE
    {
        id: 28,
        name: "CHATTY Gaming Desk with RGB",
        category: "Gaming Furniture",
        price: 7013.07,
        description: "Comfortable chair for long gaming sessions, has a 120 CM-60 CM -75CM",
        image: "https://pcbuilderqatar.com/cdn/shop/files/chatty-gaming-desk-with-rgb-562-9-pc-builder-qatar-best-pc-gaming-store-in-qatar-2.webp?v=1745620552&width=540"
    },
    {
        id: 29,
        name: "Gaming Computer Desk",
        category: "Gaming Furniture",
        price: 4999,
        description: "Spacious desk designed for gaming setups.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
    },

    // SPEAKERS AND COOLING
    {
        id: 30,
        name: "RGB Gaming Speakers",
        category: "Audio",
        price: 1499,
        description: "Desktop speakers with immersive audio.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        id: 31,
        name: "Lian Li UNI SL120 V2",
        category: "PC Components",
        price: 799,
        description: "Cooling fan with customizable RGB lighting, Triple RGB 120 MM Fan with Controller - White",
        image: "https://pcbuilderqatar.com/cdn/shop/files/Untitled-1_e9636e8a-095f-41c8-8030-66c56503b475.png?v=1750103124&width=540"
    },
    {
    id: 32,
        name: "Xigmatek Hero II Air-Case",
        category: "PC Components",
        price: 4500,
        description: "Budget for students and only for work and research and studies also it has only have 134 AMD RX580 8G i5-11400F",
        image: "https://pcbuilderqatar.com/cdn/shop/files/budget-gaming-pc-129-amd-rx580-8g-i5-11400f-pc-builder-qatar-best-pc-gaming-store-in-qatar-1.png?v=1736753909&width=540"
    },
    {
        id: 33,
        name: "Intel Core i3-14100 Tray 14th Gen CPU",
        category: "PC Components",
        price: 8770.74,
        description: "4 Cores, 8 Threads, 4.7GHz Turbo, Intel UHD Graphics 730, PCIe 5.0, DDR4 & DDR5",
        image: "https://pcbuilderqatar.com/cdn/shop/files/intel-i3-14100.png?v=1788368667&width=540"
    },
    {
        id: 34,
        name: "ASUS TUF Gaming 1200W GOLD",
        category: "PC Components",
        price: 16961.44,
        description: "ATX 3.0, PCI-E 5.0 Compatible Fully Modular Power Su Military-Grade Components, Dual Ball Bearing, Axial-tech Fan, PCB Coating - Black",
        image: "https://pcbuilderqatar.com/cdn/shop/files/fwebp_10_927c0674-7574-4fb2-a56c-93764371cec5.webp?v=1750103725&width=540"
    },
    {
        id: 35,
        name: "ATTACK SHARK X68 HE",
        category: "Keyboards",
        price: 6134.24,
        description: "Rapid Trigger 60% Keyboard Magnetic Switch White Line",
        image: "https://pcbuilderqatar.com/cdn/shop/files/loahggnh.png?v=1764756158&width=540"
    },
    {
        id: 36,
        name: "ATTACK SHARK K75 RGB Mechanical Keyboard",
        category: "Keyboards",
        price: 5396.02,
        description: " Transparent PC Keycaps, Gasket QMK/VIA Keyboard, Linear Switch, Coiled Cable",
        image: "https://pcbuilderqatar.com/cdn/shop/files/Screenshot2025-11-26134452.png?v=1764153950&width=540"
    },
    {
        id: 37,
        name: "GRAVASTAR MERCURY V75 lite",
        category: "Keyboards",
        price: 8770.74,
        description: "Mercury V75 Gaming Keyboard  Hall Effect Magnetic Switch Keyboard, 8000 Hz Polling, 0.005RT, Wired USB-C, Adjustable Actuation, Semi Aluminum Chassis Transparent Black Gaming Keyboard",
        image: "https://pcbuilderqatar.com/cdn/shop/files/Screenshot_2026-05-03_150537.png?v=1777809952&width=540"
    },
    {
        id: 38,
        name: "RK ROYAL KLUDGE RK61 Plus Wireless Mechanical Keyboard",
        category: "Keyboards",
        price: 5255.41,
        description: "60% Percent Gaming Keyboard w/Bluetooth/2.4G/USB Wired, Hot Swappable PC Game Keyboards with USB Hub, Quiet Linear SkyCyan Switches, White",
        image: "https://pcbuilderqatar.com/cdn/shop/files/610L1yFV51L._AC_SL1500.jpg?v=1750106023&width=540"
    },
    {
        id: 39,
        name: "Sony PlayStation 5 DualSense Wireless Controller",
        category: "Controllers",
        price: 900.54,
        description: " Rhythm Blue (PS5, PC, Mac & Mobile)",
        image: "https://pcbuilderqatar.com/cdn/shop/files/PlayStation-DualSense-Controller-RhythmBlue.png?v=1786792575&width=540"
    },
    {
        id: 40,
        name: "GameSir Nova Lite 2.4g",
        category: "Controllers",
        price: 675.65,
        description: "Wireless Controller for Windows PC, iPhone, Android, Switch & Steam Deck, Bluetooth Controller - purple",
        image: "https://pcbuilderqatar.com/cdn/shop/files/Untitled-1-Recovered_3afec957-006f-4b17-bea0-967a58525c71.png?v=1750102089&width=540"
    },
    {
        id: 41,
        name: "Fantech NOVA PRO WGP14 V2",
        category: "Controllers",
        price: 675.65,
        description: "Controller Wireless Multi-platform Gamepad (POLARIS)",
        image: "https://pcbuilderqatar.com/cdn/shop/files/fdjhfjh.png?v=1736792099&width=540"
    },
    {
        id: 42,
        name: "ASUS VA279HG Eye Care Gaming Monitor",
        category: "Monitor",
        price: 9649.57,
        description: "27-inch, 120 Hz- IPS, Full HD, 99% sRGB, Frameless, 120Hz, Adaptive-Sync, 1ms MPRT, HDMI, VGA, Low Blue Light, Flicker Free, Wall Mountable",
        image: "https://pcbuilderqatar.com/cdn/shop/files/fwebp_941ecea0-0026-4ade-8d16-32761f309acc.webp?v=1764695945&width=540"
    },
    {
        id: 43,
        name: "ASUS TUF Gaming",
        category: "Monitor",
        price: 17594.20,
        description: "VG279Q3A-W Gaming Monitor  27 inch, FHD (1920x1080), 180Hz, Fast IPS, ELMB Sync, 1ms (GTG), FreeSync Premium™, G-Sync Variable Overdrive, 99% sRGB - White",
        image: "https://pcbuilderqatar.com/cdn/shop/files/Untitled-1-Recovered-Recovered-Recovered_c7c0319d-6e3a-4baf-9f27-d330152d91ef.png?v=1750102835&width=540"
    },
    {
        id: 44,
        name: "ASUS ROG Strix XG32WCMS 32",
        category: "Monitor",
        price: 36893.34,
        description: "Curved Gaming Monitor (QHD 1440p, 240Hz, 0.5ms, Fast VA, FreeSync Premium, USB-C, HDR)",
        image: "https://pcbuilderqatar.com/cdn/shop/files/Screenshot_2026-04-16_105759.png?v=1776326450&width=540"
    },
    {
        id: 45,
        name: "AOC gaming C27G4ZXE",
        category: "Monitor",
        price: 17559.05,
        description: "27 Inch Curved FHD Monitor, 280Hz, 0.3ms, Fast VA, HDR10, Esports base, low Input Lag, FreeSync (1920 x 1080,300 cd/m2, HDMI 2.0 / DP 1.2)",
        image: "https://pcbuilderqatar.com/cdn/shop/files/71UJR0AiETL._AC_UF894_1000_QL80.jpg?v=1750104323&width=540"
    },
    {
        id: 46,
        name: "ATTACK SHARK L80PRO Wireless Gaming Headset",
        category: "Headset",
        price: 2075.91,
        description: "Lightseed Tech- Built-in & Detachable Dual Microphone-Lightweight Headphone with Tri-Mode(2.4GHz USB C&A Dongle/BT/Wired)-for PC Mac Switch Win-White",
        image: "https://pcbuilderqatar.com/cdn/shop/files/1_8aa0a6a0-78f9-4a91-be38-d066518ab113.png?v=1794921868&width=540",

        images:[
            "https://pcbuilderqatar.com/cdn/shop/files/2_d393f7b2-fd46-44c7-a244-36c6236a9485.png?v=1794921869&width=1600",
            "https://pcbuilderqatar.com/cdn/shop/files/3_51472040-56d5-4cca-80f4-27400fd44008.png?v=1794921870&width=1600",
            "https://pcbuilderqatar.com/cdn/shop/files/4_438fed5c-a16d-4342-bf1c-e9ef54857008.png?v=1794921870&width=1600",
            "https://pcbuilderqatar.com/cdn/shop/files/5_bd4aef1e-77bd-43c0-8ad7-eeae8c3f6754.png?v=1794921870&width=1600",
            "https://pcbuilderqatar.com/cdn/shop/files/6_a1ba9047-c390-42d6-b35d-b39ba5addef6.png?v=1794921869&width=1600",
            "https://pcbuilderqatar.com/cdn/shop/files/7_8ac8a23c-ed8f-4f90-9634-e36b11581da1.png?v=1794921869&width=1600",
        ],

    },
    
    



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

                    <div class="product-actions">
                        <button class="details-button"
                                data-details-id="${product.id}"
                                aria-label="View details for ${product.name}">
                            <i class="fas fa-eye"></i> DETAILS
                        </button>
                        <button class="add-cart"
                                data-id="${product.id}">
                            <i class="fas fa-cart-plus"></i> ADD
                        </button>
                    </div>

                </div>
            </div>
        </div>
    `;
}


/* PRODUCT DETAILS MODAL */

function openProductDetails(productId) {
    const product = products.find(item => item.id === productId);
    if (!product) return;

    let modal = document.getElementById("productDetailsModal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "productDetailsModal";
        modal.className = "product-modal";
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="product-modal-backdrop" data-close-details></div>
        <div class="product-modal-content">
            <button class="modal-close" data-close-details aria-label="Close product details">
                <i class="fas fa-xmark"></i>
            </button>
            <div class="product-modal-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-modal-info">
                <span class="product-category">${product.category}</span>
                <h2>${product.name}</h2>
                <p class="modal-description">${product.description}</p>

                <div class="product-spec-grid">
                    <div>
                        <i class="fas fa-circle-check"></i>
                        <span><strong>Availability</strong><br>In stock</span>
                    </div>
                    <div>
                        <i class="fas fa-shield-halved"></i>
                        <span><strong>Warranty</strong><br>1 year limited</span>
                    </div>
                    <div>
                        <i class="fas fa-truck-fast"></i>
                        <span><strong>Delivery</strong><br>3-7 business days</span>
                    </div>
                    <div>
                        <i class="fas fa-rotate-left"></i>
                        <span><strong>Returns</strong><br>7-day return policy</span>
                    </div>
                </div>

                <div class="modal-price-row">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="add-cart" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i> ADD TO CART
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add("active");
    document.body.classList.add("modal-open");
}

document.addEventListener("click", function(event) {
    const detailsButton = event.target.closest("[data-details-id]");

    if (detailsButton) {
        openProductDetails(Number(detailsButton.dataset.detailsId));
    }

    if (event.target.closest("[data-close-details]")) {
        const modal = document.getElementById("productDetailsModal");
        if (modal) {
            modal.classList.remove("active");
            document.body.classList.remove("modal-open");
        }
    }
});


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
