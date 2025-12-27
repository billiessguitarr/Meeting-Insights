const hamburgerBtn = document.getElementById("hamburgerBtn");
const nav = document.querySelector("nav");
const closeBtn = document.getElementById("closeBtn");

hamburgerBtn.addEventListener("click", () => {
    nav.style.left = "0";
});

closeBtn.addEventListener("click", () => {
    nav.style.left = "100%";
});

const videoContainer = document.querySelector('.research-section-body-video-cont');
const video = videoContainer.querySelector('.hover-video');

videoContainer.addEventListener('mouseenter', () => {
    video.play();
});

videoContainer.addEventListener('mouseleave', () => {
    video.pause();
    video.currentTime = 0; // resets to start
});
