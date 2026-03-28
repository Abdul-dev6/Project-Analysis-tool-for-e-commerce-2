import { products } from "./data.js";
import { displayProducts } from "./dom.js";

export const ProductCRUD = {
    currentEditIndex: null,

    // ➕ CREATE
    add(newProduct) {
        if (!newProduct.name || !newProduct.price) return;

        // --- DATA CLEANING WITH STRING METHODS ---
        // 1. trim() - Remove accidental leading/trailing spaces
        let cleanName = newProduct.name.trim();

        // 2. replace() - Normalize multiple spaces inside the string into a single space
        cleanName = cleanName.replace(/\s+/g, ' ');

        // 3. charAt() & 4. toUpperCase() & 5. slice() - Capitalize first letter of the name
        if (cleanName.length > 0) {
            cleanName = cleanName.charAt(0).toUpperCase() + cleanName.slice(1).toLowerCase();
        }

        let cleanUrl = newProduct.src.trim();
        // 6. startsWith() - Validate if the image URL is properly formatted
        if (cleanUrl.length > 0 && !cleanUrl.startsWith("http") && !cleanUrl.startsWith(".")) {
            // 7. concat() - Prepend 'https://' if missing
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

    // ❌ DELETE
    delete(index) {
        if (index < 0 || index >= products.length) return;

        products.splice(index, 1);
        displayProducts();
    },

    // ✏️ START EDIT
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

    // 🔄 UPDATE
    update(editElements, modal) {
        if (this.currentEditIndex === null) return;

        const product = products[this.currentEditIndex];

        // --- DATA CLEANING (using same string methods for updating) ---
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