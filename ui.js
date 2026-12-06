// Функции отображения каталога.
export function renderProducts(products, productList, emptyMessage) {
    productList.replaceChildren();
    products.forEach((product) => {
        const card = document.createElement("article");
        card.className = "product-card";
        const name = document.createElement("h2");
        name.className = "product-name";
        name.textContent = product.name;
        const category = document.createElement("p");
        category.className = "product-category";
        category.textContent = "Категория: " + product.category;
        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = "Цена: " + product.price.toLocaleString("ru-RU") + " ₽";
        card.append(name, category, price);
        productList.appendChild(card);
    });
    emptyMessage.classList.toggle("hidden", products.length !== 0);
}
export function renderCategories(products, categoryFilter) {
    const categories = [...new Set(products.map((product) => product.category))];
    categories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}
