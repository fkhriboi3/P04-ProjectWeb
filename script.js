console.log("JavaScript Pertemuan 8 aktif");

const STORAGE_KEY = "techstarter.registrations.v1";
const maxSeats = 40;

function loadRegistrations() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Data localStorage tidak valid:", error);
    return [];
  }
}

function saveRegistrations() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
}

let registrations = loadRegistrations();
let editingId = null;

const registrationForm = document.querySelector("#registrationForm");
const participantNameInput = document.querySelector("#participantName");
const seatRequestInput = document.querySelector("#seatRequest");
const seatMessage = document.querySelector("#seatMessage");
const registrationSummary = document.querySelector("#registrationSummary");
const registrationList = document.querySelector("#registrationList");

function getUsedSeats() {
  return registrations.reduce((total, item) => total + Number(item.seats || 0), 0);
}

function setStatus(message, type) {
  seatMessage.textContent = message;
  seatMessage.classList.remove("neutral", "success", "error");
  seatMessage.classList.add(type);
}

function renderRegistrations() {
  registrationList.replaceChildren();

  for (const item of registrations) {
    const li = document.createElement("li");
    li.textContent = `${item.name} : ${item.seats} kursi`;

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", function () {
      startEdit(item);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Hapus";
    deleteButton.addEventListener("click", function () {
      deleteRegistration(item.id);
    });

    li.appendChild(document.createTextNode(" "));
    li.appendChild(editButton);
    li.appendChild(document.createTextNode(" "));
    li.appendChild(deleteButton);

    registrationList.appendChild(li);
  }

  const used = getUsedSeats();
  registrationSummary.textContent =
    `${registrations.length} registrasi • ${used}/${maxSeats} kursi terpakai • sisa ${maxSeats - used}`;
}

function deleteRegistration(id) {
  registrations = registrations.filter((item) => item.id !== id);
  saveRegistrations();
  renderRegistrations();
  setStatus("Registrasi dihapus.", "success");
}

function startEdit(item) {
  editingId = item.id;
  participantNameInput.value = item.name;
  seatRequestInput.value = item.seats;
  participantNameInput.focus();
  setStatus("Mode edit aktif. Ubah data lalu tekan Simpan.", "neutral");
}

if (registrationForm) {
  registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = participantNameInput.value.trim();
    const seats = Number(seatRequestInput.value);

    console.log("Submit terdeteksi:", { name, seats, editingId });

    if (name.length < 2) {
      setStatus("Nama minimal 2 karakter.", "error");
      return;
    }

    if (!Number.isInteger(seats) || seats <= 0) {
      setStatus("Jumlah kursi harus bilangan bulat positif.", "error");
      return;
    }

    const isEditing = editingId !== null;

    const usedExcludingCurrent = isEditing
      ? registrations
          .filter((item) => item.id !== editingId)
          .reduce((total, item) => total + Number(item.seats || 0), 0)
      : getUsedSeats();

    if (usedExcludingCurrent + seats > maxSeats) {
      setStatus("Kursi tidak mencukupi.", "error");
      return;
    }

    if (!isEditing) {
      registrations.push({ id: Date.now(), name, seats });
      setStatus("Registrasi ditambahkan.", "success");
    } else {
      const index = registrations.findIndex((item) => item.id === editingId);
      if (index !== -1) {
        registrations[index] = { ...registrations[index], name, seats };
      }
      editingId = null;
      setStatus("Registrasi diperbarui.", "success");
    }

    saveRegistrations();
    renderRegistrations();
    registrationForm.reset();

    console.log("Setelah simpan:", registrations);
    console.log("Isi localStorage:", localStorage.getItem(STORAGE_KEY));
  });
} else {
  console.error("Form #registrationForm tidak ditemukan di HTML.");
}

renderRegistrations();