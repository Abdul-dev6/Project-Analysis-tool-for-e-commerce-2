const formConfig = JSON.parse(localStorage.getItem("formConfig")) || [];

const adminFieldsContainer = document.getElementById("admin-fields");
const addFieldBtn = document.getElementById("add-field-btn");
const clearFieldsBtn = document.getElementById("clear-fields-btn");
const fieldTypeSelect = document.getElementById("field-type-select");
const fieldNameInput = document.getElementById("field-name-input");
const saveConfigBtn = document.getElementById("save-config");
const dynamic = document.getElementById("dynamic-form");
const submitBtn = document.getElementById("submit-form");


export function clear() {
    clearFieldsBtn.addEventListener("click", () => {
        fieldNameInput.value = "";
        fieldTypeSelect.value = "";
    });
}


export function addfieldadmin() {



    const div = document.createElement("div");
    const p = document.createElement("p");
    const label = document.createElement("label");
    const buttondel = document.createElement("button");

    p.innerText = fieldNameInput.value;
    label.innerText = fieldTypeSelect.value;

    buttondel.innerText = "Delete";
    buttondel.classList.add(
        "bg-red-500",
        "text-white",
        "rounded-lg",
        "px-4",
        "py-2"
    );

    div.classList.add(
        "flex",
        "items-center",
        "gap-2",
        "bg-gray-100",
        "dark:bg-gray-800",
        "dark:text-white",
        "p-2",
        "rounded-lg"
    );

    div.appendChild(p);
    div.appendChild(label);
    div.appendChild(buttondel);
    adminFieldsContainer.appendChild(div);

    formConfig.push({
        name: fieldNameInput.value,
        type: fieldTypeSelect.value
    });

    buttondel.addEventListener("click", () => {
        div.remove();

        const index = formConfig.findIndex(
            f => f.name === p.innerText
        );
        if (index !== -1) {
            formConfig.splice(index, 1);
        }
    });

    fieldNameInput.value = "";
    fieldTypeSelect.value = "";
}

addFieldBtn.addEventListener("click", () => {
    if (!fieldNameInput.value || !fieldTypeSelect.value) {
        alert("Please fill all fields");
        return;
    }
    addfieldadmin();
});


export function saveconfig() {
    saveConfigBtn.addEventListener("click", () => {
        localStorage.setItem("formConfig", JSON.stringify(formConfig));
        alert("Configuration saved!");
    });
}


export function renderform() {
    dynamic.innerHTML = "";

    if (formConfig.length === 0) {
        dynamic.innerHTML = "<p>No fields configured</p>";
        return;
    }

    formConfig.forEach(field => {
        const div = document.createElement("div");
        const label = document.createElement("label");
        const input = document.createElement("input");

        label.innerText = field.name;
        input.type = field.type;
        input.id = field.name;

        div.classList.add(
            "flex-col",
            "gap-2",
            "p-2",
            "text-black",
            "bg-gray-100",
            "dark:bg-gray-800",
            "dark:text-black",
            "rounded-lg",
            "items-center",


        );

        div.appendChild(label);
        div.appendChild(input);
        dynamic.appendChild(div);
    });
}

function submitform() {
    let userData = {};

    formConfig.forEach((field) => {
        const input = document.getElementById(field.name);
        if (input) {
            userData[field.name] = {
                type: field.type,
                value: input.value
            };
        }
    });

    alert("Data saved!");

    document.getElementById("output").textContent =
        JSON.stringify(userData, null, 2);
}

submitBtn.addEventListener("click", submitform);
