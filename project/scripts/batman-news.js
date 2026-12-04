//Last Modified
document.getElementById("lastModified").textContent = document.lastModified;

//Current Year
const currentyear = document.querySelector("#currentyear")
const today = new Date();

currentyear.innerHTML = `${today.getFullYear()}`;

//LocalStorage Newsletters
const showNumber = document.querySelector('#showNumber');
let numReviews = Number(window.localStorage.getItem("numNews-ls")) || 0;
numReviews++;
if (numReviews == 1) {
  showNumber.textContent = `Thank you for being the first to sign up! 👍😄👍`;
} else {
  showNumber.textContent = `Number of newsletters signed up for: ${numReviews}`;
}
localStorage.setItem("numNews-ls", numReviews);