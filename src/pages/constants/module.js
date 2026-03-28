import { displayProducts } from "./dom.js";
import { initEvents } from "./event.js";
import { filterProducts } from "./filter.js";
import { themeload } from "./theme.js";

// Ensure DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    displayProducts();   // 🎯 Initial render

    initEvents();        // 🎯 Attach all event listeners

    filterProducts();    // 🎯 Apply default filters (if any)

    themeload();         // 🎯 Load theme (dark/light)
});