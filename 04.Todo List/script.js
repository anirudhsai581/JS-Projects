var input = document.querySelector("#input-box");
var add = document.querySelector(".row button");
var listContainer = document.querySelector("#list-container");

add.addEventListener("click", addTask);

function addTask() {
  if (!input.value) {
    alert("task cannot be empty");
    return;
  }
  let task = document.createElement("li");
  task.textContent = input.value;
  listContainer.appendChild(task);
  let span = document.createElement("span");
  span.innerHTML = "\u00d7";
  task.appendChild(span);

  input.value = "";
  saveData();
}

listContainer.addEventListener(
  "click",
  function (event) {
    if (event.target.tagName == "LI") {
      event.target.classList.toggle("checked");
      saveData();
    } else if (event.target.tagName === "SPAN") {
      event.target.parentElement.remove();
      saveData();
    }
  },
  false
);

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}
function showTask() {
  listContainer.innerHTML = localStorage.getItem("data");
}
showTask();
