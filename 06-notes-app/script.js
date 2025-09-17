var createBtn = document.querySelector(".container button");
var notesContainer = document.querySelector(".notes-container");
var inputBox = document.getElementsByClassName("input-box"); //will return a collection
// console.dir(inputBox);
// createBtn.addEventListener("click", () => {
//   inputBox[0].style.display = "block";
// });

function showNotes() {
  notesContainer.innerHTML = localStorage.getItem("notes");
}
showNotes();
function updateStorage() {
  localStorage.setItem("notes", notesContainer.innerHTML);
}

createBtn.addEventListener("click", createNote);

function createNote() {
  const wrapper = document.createElement("div");
  wrapper.className = "note";
  let note = document.createElement("p");
  note.classList.add("input-box");
  note.setAttribute("contenteditable", true);
  note.appendChild(document.createTextNode("\u200B"));

  let img = document.createElement("img");
  img.src = "images/delete.png";
  img.alt = "delete icon";

  //   img.addEventListener("click", deleteNote);//using individual eventlisteners wont be restored when restoring from local storage
  //we have to have a function to explicitly bind them again
  wrapper.appendChild(img);
  wrapper.appendChild(note);
  notesContainer.appendChild(wrapper);
}

function deleteNote(e) {
  let note = e.target.parentElement;
  note.remove();
  updateStorage();
}
notesContainer.addEventListener("click", function (e) {
  if (e.target.tagName === "IMG") {
    deleteNote(e);
  }
  if (e.target.tagName === "P") {
    notes = document.querySelectorAll(".input-box");
    notes.forEach((nt) => {
      nt.onblur = updateStorage; //notice we are not calling it immediately we are passing reference so which will execute each time onblur (click away or tab out)
    });
  }
});

// document.addEventListener("keydown", (event) => {
//   if (event.key === "Enter") {
//     document.execCommand("insertLineBreak");
//     event.preventDefault();
//   }
// });
