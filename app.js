// Главный модуль: обработчики поиска, фильтра и сортировки.
import { products } from "./data.js";
import { renderProducts, renderCategories } from "./ui.js";

const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const priceSort = document.querySelector("#priceSort");
const productList = document.querySelector("#productList");
const emptyMessage = document.querySelector("#emptyMessage");

function getFilteredProducts() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedSort = priceSort.value;

    let result = products.filter((product) => {
        const matchesName = product.name.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === "Все" || product.category === selectedCategory;
        return matchesName && matchesCategory;
    });

    if (selectedSort === "asc") result.sort((a, b) => a.price - b.price);
    if (selectedSort === "desc") result.sort((a, b) => b.price - a.price);
    return result;
}

function updateCatalog() {
    renderProducts(getFilteredProducts(), productList, emptyMessage);
}

renderCategories(products, categoryFilter);
updateCatalog();
searchInput.addEventListener("input", updateCatalog);
categoryFilter.addEventListener("change", updateCatalog);
priceSort.addEventListener("change", updateCatalog);
