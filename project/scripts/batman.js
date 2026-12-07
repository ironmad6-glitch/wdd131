//Last Modified
document.getElementById("lastModified").textContent = document.lastModified;

//Current Year
const currentyear = document.querySelector("#currentyear")
const today = new Date();

currentyear.innerHTML = `${today.getFullYear()}`;

//Navigation Button
const nav = document.querySelector(".navDiv")
const button = document.querySelector("#menu");

button.addEventListener('click', () => {
    nav.classList.toggle('show');
    button.classList.toggle('show');
});

//LocalStorage Newsletters
const showNumber = document.querySelector('#showNumber');
if (showNumber) {
    let numReviews = Number(window.localStorage.getItem("numNews-ls")) || 0;
    numReviews++;
    if (numReviews == 1) {
        showNumber.textContent = `Thank you for being the first to sign up! 👍😄👍`;
    } else {
        showNumber.textContent = `Number of newsletters signed up for: ${numReviews}`;
    }
    localStorage.setItem("numNews-ls", numReviews);
}

//Lore Page
const allies = [
    {
        allyName: "Alfred Pennyworth",
        alias: "Penny One",
        relate: "Father-figure",
        job: "Butler",
        imgPic: "images/profile-alfred-pennyworth-edit-200h.jpg"
    },
    {
        allyName: "Dick Grayson",
        alias: "Nightwing",
        relate: "First Robin, ward",
        job: "Hero Vigilante",
        imgPic: "images/profile-nightwing-edit-200h.jpg"
    },
    {
        allyName: "Tim Drake",
        alias: "Robin",
        relate: "Third Robin, ward",
        job: "Hero Vigilante",
        imgPic: "images/profile-robin-drake-edit-200h.jpg"
    },
    {
        allyName: "Damian Wayne",
        alias: "Robin",
        relate: "Fourth Robin, Son",
        job: "Hero Vigilante",
        imgPic: "images/profile-robin-son-edit-200h.jpg"
    },
    {
        allyName: "Selina Kyle",
        alias: "Catwoman",
        relate: "Lover, Opponent",
        job: "Hero, Thief",
        imgPic: "images/profile-catwoman-edit-200h.jpg"
    },
    {
        allyName: 'James "Jim" Gordon',
        alias: "Commisioner Gordon",
        relate: "Ally, friend",
        job: "Hero Policeman",
        imgPic: "images/profile-jim-gordon-edit-200h.jpg"
    }
];

function showBatFam(allies) {
    const section = document.querySelector("#batFam");
    if (section) {
        let sections = "";
    for (const ally of allies) {
        sections += `<section class="allies">
                <img src="${ally.imgPic}" alt="Ally" loading="lazy">
                <p>Name: ${ally.allyName}</p>
                <p>Alias: ${ally.alias}</p>
                <p>Relationship: ${ally.relate}</p>
                <p>Job: ${ally.job}</p>
            </section>`
    }
    section.innerHTML = sections;
    }
};
showBatFam(allies);