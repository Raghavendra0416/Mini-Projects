// import { products } from "./data/products.js";
import { searchByProducts, filterByCategory, sortByProducts } from "./domain/productQueries.js";
import { renderProductList } from "./ui/productList.js";
import { toggleFavourite, isFavourite } from "./domain/favouriteActions.js"
import { syncFavButton } from "./ui/favButton.js";
import { fetchProducts } from "./api/productsApi.js";
import { paintLoading, paintError } from "./ui/requestState.js";
import { renderPageNumbers } from "./ui/renderPages.js";


let products = [];
const pageSize = 10;
let currentPage = 1;
let loadingState = "loading";
async function getProducts() {
    loadingState = "loading";
    try {
        // products = await fetchProducts();
        products = await fetchProducts();
        loadingState = "success";
    } catch (err) {
        console.log('Error fetching fetchProducts function:', err.message);
        loadingState = "error";
    }
}

//---------------------------------------------
// Render Filter drop options
const filterSelect = document.querySelector("#filter");
function renderFilterOptions() {
    const categories = [...new Set(products.map((p) => p.category))];

    filterSelect.replaceChildren(
        new Option("All Categories", "all"),
        ...categories.map((category) => new Option(category, category))
    );
}

// const categories = [...new Set(products.map((p) => p.category))];
// filterSelect.replaceChildren(
//     new Option("All Categories", "all"), //<--Creates a new HTML <option> element
//     ...categories.map((category) => new Option(category, category))
// );

// filterSelect.innerHTML = categories
//     .map((c) => `<option value="${c}">${c}</option>`)
//     .join("");

//--------------------------------------------

// Get DOM elements
const myForm = document.querySelector("form");
const productsContainer = document.querySelector("#products");

// Main function to handle search, filter and sort
function updateProducts() {
    if (loadingState !== "success") return;

    // Get user input
    const formData = new FormData(myForm);
    const searchQuery = formData.get("search");
    const category = formData.get("filter");
    const sortKey = formData.get("sort");

    // Start with the original products
    let result = products;

    // 1. Search
    result = searchByProducts(result, searchQuery);
    // 2. Filter
    result = filterByCategory(result, category);
    // 3. Sort
    result = sortByProducts(result, sortKey);
    const pageCount = Math.ceil(result.length / pageSize);
    currentPage = pageCount === 0 ? 1 : Math.min(currentPage, pageCount);
    const start = (currentPage - 1) * pageSize;
    renderProductList(result.slice(start, start + pageSize), productsContainer);
    renderPageNumbers(pageCount, currentPage, (page) => {
        if (page < 1 || page > pageCount || page === currentPage) return;
        currentPage = page;
        updateProducts();
    });
}


//------------------------------
// Handling fav
function handleFav(e) {
    const button = e.target.closest("button[data-action]");
    if (!button) return;

    const id = button.closest("article")?.dataset.productId;
    if (!id) return;

    toggleFavourite(id);
    syncFavButton(button, isFavourite(id));
}

// Event Listners
myForm.addEventListener("input", () => {
    currentPage = 1;
    updateProducts();
});
productsContainer.addEventListener("click", handleFav);

// Initial rendering
// updateProducts(); // no need, initializeApp is doing it.

//---------------------
async function initializeApp() {
    paintLoading(productsContainer);
    await getProducts();

    if (loadingState === "error") {
        paintError(productsContainer, initializeApp);
        return;
    }

    renderFilterOptions();
    updateProducts();
}

initializeApp();

