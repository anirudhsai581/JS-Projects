let userInput = document.getElementById("date");
userInput.max = new Date().toISOString().split("T")[0]; //to disable future date selection
let calcBtn = document.querySelector(".input-box button");
let result = document.getElementById("result");

calcBtn.addEventListener("click", calculateAge);

function calculateAge() {
  let dob = new Date(userInput.value);

  let d1 = dob.getDate();
  let m1 = dob.getMonth(); //months are 0 indexed, jan=0
  let y1 = dob.getFullYear();

  let today = new Date();
  let d2 = today.getDate();
  let m2 = today.getMonth();
  let y2 = today.getFullYear();

  let d3, m3, y3;
  y3 = y2 - y1;
  m3 = m2 - m1;
  d3 = d2 - d1;
  if (d3 < 0) {
    m3--;
    let prevMonDays = new Date(y2, m2, 0).getDate(); //gives last day of previous month , which means no.of days in previous month
    //since days are negative we borrow previous month,  and then use those no.of days to substract our current neg value.
    //example (2025,0,0)// gives no.of days in dec 2024,i.e 31, as 0-here intends jan .day 0 means previous month last day
    d3 += prevMonDays;
  }
  if (m3 < 0) {
    y3--;
    m3 += 12;
  }
  console.log(
    `you are ${plural(y3, "year")} ${plural(m3, "month")} and ${plural(
      d3,
      "day"
    )} old`
  );
  result.innerHTML = `You are <span>${plural(
    y3,
    "year"
  )}</span>, <span> ${plural(m3, "month")}</span>  and <span>${plural(
    d3,
    "day"
  )}</span> old`;
}
function plural(n, word) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}
