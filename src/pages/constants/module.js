import { displayProducts } from "./dom.js";
import { initEvents } from "./event.js";
import { filterProducts } from "./filter.js";
import { themeload } from "./theme.js";
import { clear } from "./objectcruds.js";
import { addfieldadmin } from "./objectcruds.js";
import { saveconfig } from "./objectcruds.js";
import { renderform } from "./objectcruds.js";

document.addEventListener("DOMContentLoaded", () => {
    displayProducts();

    initEvents();

    filterProducts();

    themeload();
    clear();
    saveconfig();
    renderform();
});