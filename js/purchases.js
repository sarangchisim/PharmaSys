// purchases.js - handles list, view, and new purchase pages

// -----------------------------
// Load purchases from localStorage
// -----------------------------
let purchases = JSON.parse(localStorage.getItem("purchases")) || [];

function savePurchases() {
  localStorage.setItem("purchases", JSON.stringify(purchases));
}

// -----------------------------
// LIST PAGE
// -----------------------------
function loadPurchaseList() {
  const tbody = document.querySelector("#purchaseTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";
  purchases.forEach(p => {
    tbody.innerHTML += `
      <tr>
        <td>${p.date}</td>
        <td>${p.supplier}</td>
        <td>${p.items.length}</td>
        <td><a href="view.html?id=${p.id}">View</a></td>
      </tr>`;
  });
}

// -----------------------------
// GET PURCHASE
// -----------------------------
function getPurchase() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  return purchases.find(p => p.id === id);
}

// -----------------------------
// VIEW PAGE
// -----------------------------
function loadPurchaseView() {
  const p = getPurchase();
  if (!p) return;

  document.getElementById("pdate").innerText = p.date;
  document.getElementById("psupplier").innerText = p.supplier;

  const ul = document.getElementById("pitems");
  ul.innerHTML = "";

  p.items.forEach(i => {
    ul.innerHTML += `<li>${i}</li>`;
  });
}

// -----------------------------
// NEW PURCHASE
// -----------------------------
function addPurchase() {
  const date = document.getElementById("date").value;
  const supplier = document.getElementById("supplier").value.trim();
  const itemsRaw = document.getElementById("items").value.trim();

  if (!date || !supplier || !itemsRaw) {
    alert("All fields are required.");
    return;
  }

  const items = itemsRaw.split(",").map(i => i.trim()).filter(i => i);

  const newP = {
    id: Date.now(),
    date,
    supplier,
    items
  };

  purchases.push(newP);
  savePurchases();

  alert("Purchase saved!");
  window.location.href = "list.html";
}

// -----------------------------
// AUTO-INIT
// -----------------------------
window.onload = () => {
  if (document.body.classList.contains("purchases-list")) loadPurchaseList();
  if (document.body.classList.contains("purchases-view")) loadPurchaseView();
};
