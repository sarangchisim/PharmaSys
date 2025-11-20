// -----------------------------
// Load inventory (localStorage + fallback)
// -----------------------------
let inventory = JSON.parse(localStorage.getItem("inventory")) || [
    {
        id: 1,
        name: "Paracetamol 500mg",
        category: "Tablet",
        stock: 120
    },
    {
        id: 2,
        name: "Amoxicillin 250mg",
        category: "Capsule",
        stock: 50
    }
];

// Save inventory
function saveInventory() {
    localStorage.setItem("inventory", JSON.stringify(inventory));
}


// -----------------------------
// LIST PAGE FUNCTIONS
// -----------------------------

function loadInventoryList() {
    const table = document.querySelector("#inventoryTable tbody");
    if (!table) return;

    table.innerHTML = "";

    inventory.forEach(item => {
        table.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.category}</td>
                <td>${item.stock}</td>
                <td>
                    <a href="view.html?id=${item.id}" class="btn-view">View</a>
                    <a href="edit.html?id=${item.id}" class="btn-edit">Edit</a>
                </td>
            </tr>
        `;
    });
}


// -----------------------------
// GET PRODUCT BY ID
// -----------------------------

function getProduct() {
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));
    return inventory.find(p => p.id === id);
}


// -----------------------------
// VIEW PAGE
// -----------------------------

function loadViewPage() {
    const p = getProduct();
    if (!p) return;

    document.getElementById("pname").innerText = p.name;
    document.getElementById("pcat").innerText = p.category;
    document.getElementById("pstock").innerText = p.stock;
}


// -----------------------------
// EDIT PAGE
// -----------------------------

function loadEditPage() {
    const p = getProduct();
    if (!p) return;

    document.getElementById("name").value = p.name;
    document.getElementById("category").value = p.category;
    document.getElementById("stock").value = p.stock;
}

function saveEdit() {
    const p = getProduct();
    if (!p) return;

    const newName = document.getElementById("name").value.trim();
    const newCat = document.getElementById("category").value.trim();
    const newStock = Number(document.getElementById("stock").value);

    if (!newName || !newCat || newStock < 0) {
        alert("Please fill all fields correctly.");
        return;
    }

    p.name = newName;
    p.category = newCat;
    p.stock = newStock;

    saveInventory();
    alert("Product updated successfully!");
    window.location.href = "list.html";
}


// -----------------------------
// ADD NEW PRODUCT PAGE
// -----------------------------

function addProduct() {
    const name = document.getElementById("name").value.trim();
    const category = document.getElementById("category").value.trim();
    const stock = Number(document.getElementById("stock").value);

    if (!name || !category || stock < 0) {
        alert("Please fill all fields correctly.");
        return;
    }

    const newProduct = {
        id: Date.now(),
        name,
        category,
        stock
    };

    inventory.push(newProduct);
    saveInventory();

    alert("New product added!");
    window.location.href = "list.html";
}


// -----------------------------
// AUTO-INITIALIZER
// -----------------------------

window.onload = () => {
    if (document.body.classList.contains("inventory-list")) loadInventoryList();
    if (document.body.classList.contains("inventory-view")) loadViewPage();
    if (document.body.classList.contains("inventory-edit")) loadEditPage();
};
