const TOTAL = 23;

const popup = document.getElementById("popup");
const popupImg = document.getElementById("popupImg");

// RANDOM PHOTO
function showPhoto() {
const num = Math.floor(Math.random() * TOTAL) + 1;

popupImg.src = `hooyo${num}.jpg`;
popup.style.display = "block";

setTimeout(() => {
popup.style.display = "none";
}, 2000);
}

// PAGE SWITCH
function next(id) {
showPhoto();
document.getElementById(id).scrollIntoView({ behavior: "smooth" });
document.getElementById(id).classList.add("active");
}

// FINAL BUTTON
document.getElementById("finalBtn").onclick = function () {

showPhoto();

if (typeof confetti !== "undefined") {
confetti({ particleCount: 300, spread: 120 });
}

document.getElementById("final").classList.add("active");
document.getElementById("final").scrollIntoView({ behavior: "smooth" });
};

// MUSIC START (first click anywhere)
document.body.addEventListener("click", function () {
const song = document.getElementById("song");
if (song.paused) {
song.play().catch(() => {});
}
});