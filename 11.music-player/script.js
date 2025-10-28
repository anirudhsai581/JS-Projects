let progress = document.querySelector("#progress");
let song = document.querySelector("#song");
let ctrlIcon = document.querySelector("#ctrlIcon");

let isSeeking = false; // guard while user is dragging

song.onloadedmetadata = function () {
  progress.max = song.duration;
  progress.value = song.currentTime;
};
ctrlIcon.addEventListener("click", playPause);

function playPause() {
  if (ctrlIcon.classList.contains("fa-pause")) {
    song.pause(); //song.pause() → does not return a Promise,its synchronous.
    ctrlIcon.classList.remove("fa-pause");
    ctrlIcon.classList.add("fa-play");
  } else {
    //song.play() → returns a Promise.
    song.play().catch(() => {}); // handle promise quietly; //pause and play are default inbuilt functions available on audio element
    ctrlIcon.classList.remove("fa-play");
    ctrlIcon.classList.add("fa-pause");
  }
}

// if (!song.paused) {
//   setInterval(() => {
//     progress.value = song.currentTime;
//   }, 500); //this is needed to update slider after every 500ms otherwise it wont move continously
// }
// while the user is dragging, update only the UI value and set a flag
progress.addEventListener("input", () => {
  isSeeking = true;
  // optional: show a preview time display here
});

setInterval(() => {
  if (!song.paused && !isSeeking) {
    // only update while playing
    progress.value = song.currentTime;
  }
}, 500); //this is needed to update slider after every 500ms otherwise it wont move continously

progress.onchange = async function () {
  song.currentTime = progress.value;
  isSeeking = false;
  try {
    await song.play();
    ctrlIcon.classList.add("fa-pause");
    ctrlIcon.classList.remove("fa-play");
  } catch (err) {
    ctrlIcon.classList.add("fa-pause");
    ctrlIcon.classList.remove("fa-play");
  }
};
