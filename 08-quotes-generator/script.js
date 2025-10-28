const api_url = "https://quotes-api-self.vercel.app/quote";
const quote = document.getElementById("quote");
const author = document.getElementById("author");
const quoteBtn = document.querySelector("#quote-btn");
quoteBtn.addEventListener("click", () => {
  getquote(api_url);
});
async function getquote(url) {
  const response = await fetch(url);
  let data = await response.json();
  //   console.log(data);
  quote.innerHTML = data.quote;
  author.innerHTML = data.author;
  if (data.author == "Unknown") {
    author.innerHTML = "A famous person";
  }
}
getquote(api_url);

function tweet() {
  window.open(
    "https://twitter.com/intent/tweet?text=" +
      encodeURIComponent(quote.innerHTML + "\n----by " + author.innerHTML),
    "Tweet window",
    "height=300,width=600"
  );
}
