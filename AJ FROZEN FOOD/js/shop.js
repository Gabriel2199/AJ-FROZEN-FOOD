// AJ FROZEN FOOD SHOP PAGE

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search");
const filtersContainer = document.getElementById("filters");
const resultCount = document.getElementById("result-count");

let activeCategory = "All";
let searchTerm = "";
// PRODUCT CATEGORY IMAGES
const productImages = {
    "Chicken & Turkey": "images/chicken.jpg",
    "Sausages": "images/sausages.jpg",
    "Beef & Meat": "images/beef.jpg",
    "Fish & Seafood": "images/fish.jpg"
};

// DISPLAY CATEGORY FILTERS
function displayFilters() {
    const categories = ["All", ...CATEGORIES];

    filtersContainer.innerHTML = categories.map(category => `
        <button
            class="filter-btn ${activeCategory === category ? "active" : ""}"
            onclick="selectCategory('${category}')">
            ${category}
        </button>
    `).join("");
}

// SELECT CATEGORY
function selectCategory(category) {
    activeCategory = category;
    displayFilters();
    displayProducts();
}

// DISPLAY PRODUCTS
function displayProducts() {
    const filteredProducts = PRODUCTS.filter(product => {

        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    resultCount.textContent =
        `${filteredProducts.length} products found`;

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <p class="no-products">
                Sorry, no products found.
            </p>
        `;
        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">

           <div class="product-image">
    <img
       src="${product.image}"
        alt="${product.name}"
        loading="lazy"
    >
</div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-price">
                    ${formatPrice(product.price)}
                    <small>/ kg</small>
                </div>
                <button onclick="addToCart(${product.id})">Add to Cart</button>

            </div>

        </div>
    `).join("");
}

// SEARCH PRODUCTS
searchInput.addEventListener("input", function() {
    searchTerm = this.value.toLowerCase().trim();
    displayProducts();
});

// START SHOP PAGE
displayFilters();
displayProducts();