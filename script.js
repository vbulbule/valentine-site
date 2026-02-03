const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

function moveNoButton() {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

yesBtn.addEventListener("click", () => {
    window.location.href = "yes.html";
});

// ----- Slideshow Collage -----

const images = [
    "img1.jpeg","img2.jpeg","img3.jpeg","img4.jpeg","img5.jpeg",
    "img6.jpeg","img7.jpeg","img8.jpeg","img9.jpeg","img10.jpeg"
];

const bgImage = document.getElementById("bgImage");

function getRandomImage() {
    return images[Math.floor(Math.random() * images.length)];
}

function changeBackground() {
    bgImage.style.opacity = 0;

    setTimeout(() => {
        bgImage.src = getRandomImage();
        bgImage.style.opacity = 1;
    }, 2000);
}

// initial image
bgImage.src = getRandomImage();

// change every 6 seconds
setInterval(changeBackground, 6000);
