//Last Modified
document.getElementById("lastModified").textContent = document.lastModified;

//Current Year
const currentyear = document.querySelector("#currentyear")
const today = new Date();

currentyear.innerHTML = `${today.getFullYear()}`;

// Local Storage: number of reviews completed
const showNumber = document.querySelector('#showNumber');
let numReviews = Number(window.localStorage.getItem("numReviews-ls")) || 0;
numReviews++;
if (numReviews == 1) {
  showNumber.textContent = `Thank you for posting the first review! 👍😄👍`;
} else {
  showNumber.textContent = `Number of newsletters signed up for: ${numReviews}`;
}
localStorage.setItem("numReviews-ls", numReviews);