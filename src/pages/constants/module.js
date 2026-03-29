import { displayProducts } from "./dom.js";
import { initEvents } from "./event.js";
import { filterProducts } from "./filter.js";
import { themeload } from "./theme.js";

document.addEventListener("DOMContentLoaded", () => {
    displayProducts();

    initEvents();

    filterProducts();

    themeload();
});