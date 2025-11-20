// admin.js - handles Users and Settings pages with localStorage

/* -----------------------------
   USERS PAGE LOGIC
----------------------------- */

let users = JSON.parse(localStorage.getItem("users")) || [];
let editUserId = null;

function renderUsers() {
  const tbody = document.querySelector("#usersTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";
  users.forEach(u => {
    tbody.innerHTML += `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.role}</td>
        <td>${u.status}</td>
        <td>
          <button onclick="editUser(${u.id})">Edit</button>
          <button onclick="deleteUser(${u.id})">Delete</button>
        </td>
      </tr>`;
  });
}

function showAddUserForm() {
  document.getElementById("userFormContainer").style.display = "block";
  document.getElementById("formTitle").innerText = "Add New User";
  editUserId = null;
  document.getElementById("userName").value = "";
  document.getElementById("userEmail").value = "";
  document.getElementById("userRole").value = "staff";
  document.getElementById("userPassword").value = "";
  document.getElementById("userStatus").value = "active";
}

function hideUserForm() {
  document.getElementById("userFormContainer").style.display = "none";
}

function saveUser() {
  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const role = document.getElementById("userRole").value;
  const password = document.getElementById("userPassword").value;
  const status = document.getElementById("userStatus").value;

  if (!name || !email || !role || (!editUserId && !password)) {
    alert("Please fill all required fields.");
    return;
  }

  if (editUserId) {
    // edit existing
    const user = users.find(u => u.id === editUserId);
    user.name = name;
    user.email = email;
    user.role = role;
    if (password) user.password = password;
    user.status = status;
  } else {
    // new user
    const newUser = {
      id: Date.now(),
      name,
      email,
      role,
      password,
      status
    };
    users.push(newUser);
  }

  localStorage.setItem("users", JSON.stringify(users));
  hideUserForm();
  renderUsers();
}

/* Edit user */
function editUser(id) {
  const user = users.find(u => u.id === id);
  if (!user) return;
  editUserId = id;

  document.getElementById("userFormContainer").style.display = "block";
  document.getElementById("formTitle").innerText = "Edit User";
  document.getElementById("userName").value = user.name;
  document.getElementById("userEmail").value = user.email;
  document.getElementById("userRole").value = user.role;
  document.getElementById("userPassword").value = "";
  document.getElementById("userStatus").value = user.status;
}

/* Delete user */
function deleteUser(id) {
  if (!confirm("Delete this user?")) return;
  users = users.filter(u => u.id !== id);
  localStorage.setItem("users", JSON.stringify(users));
  renderUsers();
}

/* -----------------------------
   SETTINGS PAGE LOGIC
----------------------------- */

function loadSettings() {
  const settings = JSON.parse(localStorage.getItem("settings")) || {};
  document.getElementById("pharmacyName").value = settings.name || "";
  document.getElementById("pharmacyAddress").value = settings.address || "";
  document.getElementById("pharmacyContact").value = settings.contact || "";
  document.getElementById("taxRate").value = settings.tax || 0;
  document.getElementById("discountRate").value = settings.discount || 0;
}

function saveSettings() {
  const settings = {
    name: document.getElementById("pharmacyName").value.trim(),
    address: document.getElementById("pharmacyAddress").value.trim(),
    contact: document.getElementById("pharmacyContact").value.trim(),
    tax: parseFloat(document.getElementById("taxRate").value) || 0,
    discount: parseFloat(document.getElementById("discountRate").value) || 0
  };
  localStorage.setItem("settings", JSON.stringify(settings));
  alert("Settings saved!");
}

/* -----------------------------
   AUTO INIT
----------------------------- */
window.onload = () => {
  if (document.body.classList.contains("admin-users")) renderUsers();
  if (document.body.classList.contains("admin-settings")) loadSettings();
};
