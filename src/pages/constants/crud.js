import { products } from "../../pages/database/data.js";
import { displayProducts } from "./dom.js";

export const ProductCRUD = {
    currentEditIndex: null,

    add(newProduct) {
        if (!newProduct.name || !newProduct.price) return;

        let cleanName = newProduct.name.trim();

        cleanName = cleanName.replace(/\s+/g, ' ');

        if (cleanName.length > 0) {
            cleanName = cleanName.charAt(0).toUpperCase() + cleanName.slice(1).toLowerCase();
        }

        let cleanUrl = newProduct.src.trim();
        if (cleanUrl.length > 0 && !cleanUrl.startsWith("http") && !cleanUrl.startsWith(".")) {
            cleanUrl = "https://".concat(cleanUrl);
        }

        products.push({
            ...newProduct,
            name: cleanName,
            src: cleanUrl,
            price: Number(newProduct.price),
            quantity: Number(newProduct.quantity)
        });

        displayProducts();
    },

    delete(index) {
        if (index < 0 || index >= products.length) return;

        products.splice(index, 1);
        displayProducts();
    },

    startEdit(index, editElements, modal) {
        if (index < 0 || index >= products.length) return;

        this.currentEditIndex = index;
        const item = products[index];

        editElements.url.value = item.src;
        editElements.platform.value = item.platform || item.Platform;
        editElements.name.value = item.name;
        editElements.price.value = item.price;
        editElements.quantity.value = item.quantity;

        modal.classList.remove("hidden");
    },

    update(editElements, modal) {
        if (this.currentEditIndex === null) return;

        const product = products[this.currentEditIndex];

        let updatedName = editElements.name.value.trim().replace(/\s+/g, ' ');
        if (updatedName.length > 0) {
            updatedName = updatedName.charAt(0).toUpperCase() + updatedName.slice(1).toLowerCase();
        }

        let updatedUrl = editElements.url.value.trim();
        if (updatedUrl.length > 0 && !updatedUrl.startsWith("http") && !updatedUrl.startsWith(".")) {
            updatedUrl = "https://".concat(updatedUrl);
        }

        Object.assign(product, {
            src: updatedUrl,
            platform: editElements.platform.value.trim(),
            name: updatedName,
            price: Number(editElements.price.value),
            quantity: Number(editElements.quantity.value)
        });

        displayProducts();
        modal.classList.add("hidden");
        this.currentEditIndex = null;
    }
};