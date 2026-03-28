import { ProductCRUD } from "./crud.js";

export const initEvents = () => {
    const form = document.getElementById("form");
    if (!form) return;

    const editModal = document.getElementById("edit-modal");

    const editElements = {
        url: document.getElementById("edit-url"),
        platform: document.getElementById("edit-platform"),
        name: document.getElementById("edit-name"),
        price: document.getElementById("edit-price"),
        quantity: document.getElementById("edit-quantity")
    };

    const inputs = {
        url: document.getElementById("url"),
        platform: document.getElementById("platform"),
        name: document.getElementById("name"),
        price: document.getElementById("price"),
        quantity: document.getElementById("quantity")
    };

    const cancelBtn = document.getElementById("cancel-btn");
    const updateBtn = document.getElementById("update-btn");

    // ➕ ADD PRODUCT
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        if (!inputs.name.value || !inputs.price.value) return;

        const newProduct = {
            src: inputs.url.value,
            platform: inputs.platform.value, // ✅ fixed
            name: inputs.name.value,
            price: Number(inputs.price.value),
            quantity: Number(inputs.quantity.value)
        };

        ProductCRUD.add(newProduct);
        form.reset();
    });

    // ❌ CANCEL EDIT
    if (cancelBtn) {
        cancelBtn.addEventListener("click", () => {
            editModal.classList.add("hidden");
            ProductCRUD.currentEditIndex = null; // ✅ reset state
        });
    }

    // 🔄 UPDATE PRODUCT
    if (updateBtn) {
        updateBtn.addEventListener("click", () => {
            ProductCRUD.update(editElements, editModal);
        });
    }

    // 🌍 GLOBAL FUNCTIONS (for onclick in HTML)
    window.deleteProduct = (index) => ProductCRUD.delete(index);
    window.editProduct = (index) =>
        ProductCRUD.startEdit(index, editElements, editModal);
};