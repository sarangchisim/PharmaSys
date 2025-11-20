// prescriptions.js - handles list, view, and new prescription pages

// -----------------------------
// Load prescriptions from localStorage
// -----------------------------
let prescriptions = JSON.parse(localStorage.getItem("prescriptions")) || [];

function savePrescriptions() {
  localStorage.setItem("prescriptions", JSON.stringify(prescriptions));
}

// -----------------------------
// LIST PAGE
// -----------------------------
function loadPrescriptionList() {
  const tbody = document.querySelector("#prescriptionTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";
  prescriptions.forEach(p => {
    tbody.innerHTML += `
      <tr>
        <td>${p.date}</td>
        <td>${p.patient}</td>
        <td>${p.doctor}</td>
        <td><a href="view.html?id=${p.id}">View</a></td>
      </tr>`;
  });
}

// -----------------------------
// GET PRESCRIPTION
// -----------------------------
function getPrescription() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  return prescriptions.find(p => p.id === id);
}

// -----------------------------
// VIEW PAGE
// -----------------------------
function loadPrescriptionView() {
  const p = getPrescription();
  if (!p) return;

  document.getElementById("pPatient").innerText = p.patient;
  document.getElementById("pDoctor").innerText = p.doctor;
  document.getElementById("pDate").innerText = p.date;

  const ul = document.getElementById("pMedicines");
  ul.innerHTML = "";
  p.medicines.forEach(m => {
    ul.innerHTML += `<li>${m}</li>`;
  });
}

// -----------------------------
// NEW PRESCRIPTION
// -----------------------------
function addPrescription() {
  const patient = document.getElementById("patient").value.trim();
  const doctor = document.getElementById("doctor").value.trim();
  const date = document.getElementById("date").value;
  const medsRaw = document.getElementById("medicines").value.trim();

  if (!patient || !doctor || !date || !medsRaw) {
    alert("All fields are required.");
    return;
  }

  const medicines = medsRaw.split(",").map(m => m.trim()).filter(m => m);

  const newP = {
    id: Date.now(),
    patient,
    doctor,
    date,
    medicines
  };

  prescriptions.push(newP);
  savePrescriptions();

  alert("Prescription saved!");
  window.location.href = "list.html";
}

// -----------------------------
// AUTO-INIT
// -----------------------------
window.onload = () => {
  if (document.body.classList.contains("prescriptions-list")) loadPrescriptionList();
  if (document.body.classList.contains("prescriptions-view")) loadPrescriptionView();
};
