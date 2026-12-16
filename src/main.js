import './style.css'

import { animationInfo } from "./animations.js";

animationInfo("#footer");

import { animationDate } from "./animations.js";

animationDate("#date");


const video = document.getElementById("trailer");
const bouton = document.getElementById("btn-lecture");

video.volume = 0.2;


bouton.addEventListener("click", () => {
    if (video.paused) {
        video.play();

} else {
        video.pause();
    }
});

bouton.addEventListener("mouseenter", () => {
    gsap.to(bouton, {
        opacity: 1,
        duration: 0.5,
        ease: "power2.out"
    });
});

bouton.addEventListener("mouseleave", () => {
    if (!video.paused) {
        gsap.to(bouton, {
            opacity: 0,
            duration: 0.5
        });
    }
});

video.addEventListener("pause", () => {
    gsap.to(bouton, {
        opacity: 1,
        duration: 0.3
    });
});

video.addEventListener("play", () => {
    gsap.to(bouton, {
        opacity: 0,
        duration: 0.5
    });
});
// mette le barba dans le main