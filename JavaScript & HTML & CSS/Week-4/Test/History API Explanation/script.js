const app = document.querySelector("#app");
const urlDisplay = document.querySelector("#url-display");

const backBtn = document.querySelector("#back-btn");
const forwardBtn = document.querySelector("#forward-btn");

const products = [
    { id: 101, name: "Laptop", category: "electronics", price: 50000 },
    { id: 102, name: "Mobile", category: "electronics", price: 20000 },
    { id: 103, name: "Shoes", category: "fashion", price: 3000 },
    { id: 104, name: "T-Shirt", category: "fashion", price: 1000 }
];


// 1. Navigate to another page
function navigate(url) {
    history.pushState({}, "", url);
    renderPage();
}

// 2. Replace the current history entry
function updateFilters(category, sort) {
    const params = new URLSearchParams();
    if (category !== "all") {
        params.set("category", category);
    }
    if (sort !== "default") {
        params.set("sort", sort);
    }

    const queryString = params.toString();
    const url = queryString
        ? `/products?${queryString}`
        : "/products";

    history.replaceState(
        { category, sort },
        "",
        url
    );
    renderPage();
}


// 3. Render the correct page
function renderPage() {
    const path = window.location.pathname;
    const params = new URLSearchParams(
        window.location.search
    );
    urlDisplay.textContent =
        window.location.pathname + window.location.search;


    // HOME PAGE
    if (path === "/") {
        app.innerHTML = `
            <h2>Welcome to our Store</h2>
            <p>Explore our latest products.</p>

            <button data-link="/products">
                Explore Products
            </button>
        `;
    }

    // PRODUCTS PAGE
    else if (path === "/products") {
        const category = params.get("category") || "all";
        const sort = params.get("sort") || "default";
        let filteredProducts = [...products];

        // Filter products
        if (category !== "all") {
            filteredProducts = filteredProducts.filter(
                product => product.category === category
            );
        }

        // Sort products
        if (sort === "price-low") {
            filteredProducts.sort(
                (a, b) => a.price - b.price
            );
        }
        else if (sort === "price-high") {
            filteredProducts.sort(
                (a, b) => b.price - a.price
            );
        }

        app.innerHTML = `
            <h2>Our Products</h2>
            <div class="filters">
                <select id="category">
                    <option value="all">All Categories</option>
                    <option value="electronics">Electronics</option>
                    <option value="fashion">Fashion</option>
                </select>

                <select id="sort">
                    <option value="default">Default Sorting</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                </select>
            </div>

            <div class="product-list">
                ${filteredProducts.map(product => `
                    <div class="product-card">
                        <h3>${product.name}</h3>
                        <p>Price: ₹${product.price}</p>

                        <button data-link="/products/${product.id}">
                            View Details
                        </button>
                    </div>
                `).join("")}
            </div>
        `;

        // Restore selected filter values from URL
        document.querySelector("#category").value = category;
        document.querySelector("#sort").value = sort;
    }

    // PRODUCT DETAILS PAGE
    else if (path.startsWith("/products/")) {
        const productId = Number(path.split("/")[2]);
        const product = products.find(
            item => item.id === productId
        );

        if (!product) {
            app.innerHTML = "<h2>Product not found</h2>";
        } else {
            app.innerHTML = `
                <h2>${product.name}</h2>
                <p>Product ID: ${product.id}</p>
                <p>Category: ${product.category}</p>
                <p>Price: ₹${product.price}</p>

                <button data-link="/products">
                    Back to Products
                </button>
            `;
        }
    }
    // ABOUT PAGE
    else if (path === "/about") {
        app.innerHTML = `
            <h2>About Us</h2>
            <p>Welcome to our e-commerce store.</p>
        `;
    } else {
        app.innerHTML = "<h2>404 - Page Not Found</h2>";
    }
}


// 4. Handle navigation button clicks
document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-link]");
    if (!button) return;
    navigate(button.dataset.link);
});


// 5. Handle filter and sorting changes
app.addEventListener("change", (event) => {
    if (
        event.target.id === "category" ||
        event.target.id === "sort"
    ) {
        const category = document.querySelector("#category").value;
        const sort = document.querySelector("#sort").value;

        updateFilters(category, sort);
    }
});


// 6. Handle browser Back and Forward buttons
window.addEventListener("popstate", (event) => {

    console.log("Navigated through browser history");

    console.log("Current state:", event.state);

    renderPage();

});


// 7. Custom Back and Forward buttons
backBtn.addEventListener("click", () => {
    history.back();
});

forwardBtn.addEventListener("click", () => {
    history.forward();
});


// 8. Initial page rendering
renderPage();
