// src/js/dom.js
import { products } from "./data.js";

export const displayProducts = (list = products) => {
    const container = document.getElementById("product-container");
    if (!container) return;
    container.innerHTML = list.map((item, index) => {
        // --- DISPLAY FORMATTING WITH STRING METHODS ---
        // 10. padStart() - Ensure quantity always displays as at least 3 digits (e.g. "005", "120")
        const formattedQty = String(item.quantity).padStart(3, '0');

        // 11. substring() - Prevent extremely long platform names from breaking the card UI
        let platformName = item.platform || item.Platform || "Unknown";
        if (platformName.length > 15) {
            platformName = platformName.substring(0, 15) + "...";
        }

        return `
        <div class="group relative bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-100 dark:border-gray-700 pb-4">
            <div class="relative w-full h-48 overflow-hidden">
                <img src="${item.src}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                <div class="absolute top-3 right-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 dark:text-gray-200 shadow-sm border border-gray-200 dark:border-gray-600">
                    <i class="fa-solid fa-box"></i> Stock: ${formattedQty}
                </div>
            </div>
            
            <div class="px-5 pt-4">
                <div class="flex justify-between items-start mb-2 gap-2">
                    <h2 class="text-xl font-bold text-gray-900 dark:text-white truncate" title="${item.name}">${item.name}</h2>
                    <span class="bg-blue-100 whitespace-nowrap text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                        ${platformName}
                    </span>
                </div>
                
                <p class="text-2xl font-extrabold text-blue-600 dark:text-blue-400 mb-5">$${item.price}</p>
                
                <div class="flex gap-2">
                    <button onclick="editProduct(${index})" class="flex-1 py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors duration-200 shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] flex justify-center items-center gap-2">
                        <i class="fa-solid fa-pen"></i> Edit
                    </button>
                    <button onclick="deleteProduct(${index})" class="flex-1 py-2 px-3 rounded-lg bg-rose-500 hover:bg-rose-600 text-white font-medium transition-colors duration-200 shadow-[0_4px_14px_0_rgba(244,63,94,0.39)] flex justify-center items-center gap-2">
                        <i class="fa-solid fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>`;
    }).join("");
};