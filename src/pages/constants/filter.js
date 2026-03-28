import { products } from "./data.js";
import { displayProducts } from "./dom.js";

const filter = document.getElementById("filter-platform");
const search = document.getElementById("search");
const minPrice = document.getElementById("min-price");
const maxPrice = document.getElementById("max-price");
const filterStock = document.getElementById("filter-stock");
const sortBy = document.getElementById("sort-by");
const clearAll = document.getElementById("clear-all");
const filterBtn = document.getElementById("filter-btn");

export function filterProducts() {
    let productList = [...products];

    const platformVal = filter?.value?.toLowerCase() || "";
    // Note: searchVal data cleaned globally later inside filter logic
    const searchInput = search?.value?.toLowerCase().trim() || "";
    
    const minVal = minPrice?.value !== "" ? Number(minPrice?.value) : 0;
    const maxVal = maxPrice?.value !== "" ? Number(maxPrice?.value) : Infinity;
    const stockVal = filterStock?.value || "";
    const sortVal = sortBy?.value || "";

    if (platformVal) {
        productList = productList.filter(item => {
            const plat = item.platform || item.Platform || "";
            return plat.toLowerCase().includes(platformVal);
        });
    }

    if (searchInput) {
        // --- SEARCH FUNCTIONALITIES WITH STRING METHODS ---
        // 8. split() - Break the search input into an array of individual words (e.g. "red shirt" -> ["red", "shirt"])
        const keywords = searchInput.split(/\s+/);

        productList = productList.filter(item => {
            const lowerName = item.name.toLowerCase();
            // 9. includes() - Check if the product name contains EVERY keyword entered
            return keywords.every(kw => lowerName.includes(kw));
        });
    }

    productList = productList.filter(item =>
        item.price >= minVal && item.price <= maxVal
    );

    if (stockVal === "in") {
        productList = productList.filter(item => item.quantity > 0);
    } else if (stockVal === "out") {
        productList = productList.filter(item => item.quantity === 0);
    }

    switch (sortVal) {
        case "price-asc":
            productList.sort((a, b) => a.price - b.price);
            break;
        case "price-desc":
            productList.sort((a, b) => b.price - a.price);
            break;
        case "newest":
            // Better if you have id or timestamp
            productList.sort((a, b) => b.id - a.id);
            break;
        default:
            break;
    }

    displayProducts(productList);
    clearFilters();
}

export function clearFilters() {
    if (filter) filter.value = "";
    if (search) search.value = "";
    if (minPrice) minPrice.value = "";
    if (maxPrice) maxPrice.value = "";
    if (filterStock) filterStock.value = "";
    if (sortBy) sortBy.value = "";
}

if (filterBtn) {
    filterBtn.addEventListener("click", filterProducts);
}

if (clearAll) {
    clearAll.addEventListener("click", () => {
        clearFilters();
        displayProducts();
    });
}