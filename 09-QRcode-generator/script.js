const api_url =
  "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=";
const imgBox = document.querySelector("#imgBox");
const input = document.querySelector(".container input");
const qrBtn = document.querySelector(".container button");
const qrImg = document.querySelector("#imgBox img");
const spinner = document.querySelector("#spinner");
qrBtn.addEventListener("click", generateQR);
let lastText = "";
async function generateQR() {
  let qrText = input.value.trim();
  if (qrText.length === 0) {
    input.classList.add("error");
    setTimeout(() => {
      input.classList.remove("error");
    }, 1000);
    return;
  }
  if (qrText === lastText) {
    imgBox.classList.add("show-img");
    return;
  }
  // encode text so URL is valid
  const url = api_url + encodeURIComponent(qrText);
  // show spinner and ensure image is hidden until load
  spinner.classList.remove("hidden");
  qrImg.classList.add("hidden");
  imgBox.classList.add("show-img");

  qrImg.onload = () => {
    spinner.classList.add("hidden");
    qrImg.classList.remove("hidden");
    lastText = qrText;
  };
  qrImg.onerror = () => {
    spinner.classList.add("hidden");
    qrImg.classList.add("hidden");
    imgBox.classList.remove("show-img");
    lastText = ""; // clear so user can retry
    alert("Failed to load QR image. Try again.");
  };

  qrImg.src = url;
  console.dir(qrImg.src);
}
