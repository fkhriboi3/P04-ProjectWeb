console.log("JavaScript Pertemuan 6 aktif"); 

const eventName = "TechStarter Day";
const maxSeats = 40;
let registered = 27;

console.log(eventName);
console.log(maxSeats);
console.log(registered);

const remaining = maxSeats - registered;
console.log(`Sisa kursi: ${remaining}`);

const requested = 2; 
 
if (requested <= remaining) { 
  console.log("Permintaan dapat dilayani"); 
} else { 
  console.log("Kursi tidak cukup"); 
} 

function checkSeats(requested) { 
  const remaining = maxSeats - registered; 
}
function registerSeats(requested) { 
  const remaining = maxSeats - registered; 
 
  if (!Number.isInteger(requested) || requested <= 0) { 
    return "Input tidak valid."; 
  } 
 
  if (requested > remaining) { 
    return `Gagal. Hanya tersisa ${remaining} kursi.`; 
  } 
 
  registered = registered + requested; 
  return `Berhasil. Total terdaftar sekarang ${registered}.`; 
} 

const seatForm = document.querySelector("#seatForm");
const seatRequestInput = document.querySelector("#seatRequest");
const seatMessage = document.querySelector("#seatMessage");

console.log(seatForm);
console.log(seatRequestInput);
console.log(seatMessage);

function setStatus(message, type) {
  seatMessage.textContent = message;
  seatMessage.classList.remove("neutral", "success", "error");
  seatMessage.classList.add(type);
}

seatForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const rawValue = seatRequestInput.value;
  const requested = Number(rawValue);

  console.log(rawValue, typeof rawValue);
  console.log(requested, typeof requested);

  const remaining = maxSeats - registered;

  if (!Number.isInteger(requested) || requested <= 0) {
    setStatus("Masukkan jumlah kursi bulat lebih dari 0.", "error");
    return;
  }

  if (requested <= remaining) {
    setStatus(`Tersedia. Masih ada ${remaining} kursi.`, "success");
  } else {
    setStatus(`Tidak cukup. Sisa kursi hanya ${remaining}.`, "error");
  }
});

seatRequestInput.addEventListener("input", function () {
  setStatus("Nilai berubah. Tekan Cek Kursi untuk memeriksa.", "neutral");
});
