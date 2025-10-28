let toastBox = document.getElementById("toastBox");
function showToast(msg) {
  let toast = document.createElement("div");
  toast.classList.add("toast");
  toast.innerHTML = msg;
  toastBox.appendChild(toast);

  if (msg.includes("Error")) {
    toast.classList.add("error");
  }
  if (msg.includes("Invalid")) {
    toast.classList.add("invalid");
  }
  setTimeout(() => {
    toast.remove();
  }, 6000);
}
let successMsg =
  '<i class="fa-solid fa-circle-check"></i> Sucessfully submitted';
let errorMsg = '<i class="fa-solid fa-circle-xmark"></i>Please Fix the Error!';
let invalidMsg =
  '<i class="fa-solid fa-circle-exclamation"></i>Invalid input, check again';

let successBtn = document.querySelector(".success");
successBtn.addEventListener("click", () => {
  showToast(successMsg);
});
let errorBtn = document.querySelector(".error");
errorBtn.addEventListener("click", () => {
  showToast(errorMsg);
});
let invalidBtn = document.querySelector(".invalid");
invalidBtn.addEventListener("click", () => {
  showToast(invalidMsg);
});
