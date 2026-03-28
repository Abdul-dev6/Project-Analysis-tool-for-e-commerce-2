const theme = document.getElementById("theme-toggle");

export function toggle() {
    let browsertheme = localStorage.getItem("theme") || "light";

    if (browsertheme === "dark") {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
    }
    else {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
    }
    themeload();
}

export function themeload() {
    let loadtheme = localStorage.getItem("theme") || "light";

    if (loadtheme === "dark") {
        document.documentElement.classList.add("dark");
        if (theme) theme.innerHTML = "<i class='fa-solid fa-sun text-yellow-300'></i> Light Mode";
    }
    else {
        document.documentElement.classList.remove("dark");
        document.documentElement.classList.add("light");
        if (theme) theme.innerHTML = "<i class='fa-solid fa-moon text-yellow-400'></i> Dark Mode";
    }
}

if (theme) {
    theme.addEventListener("click", toggle);
}