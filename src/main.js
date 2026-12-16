import './style.css'
import "./photoswipe.js";
import "./animations.js";
import "./contact.js";

import { animationInfo, animationDate, animationTherapie } from "./animations.js";

if (document.querySelector("#date") && document.querySelector("#genre")) {
  animationDate();
}

if (document.querySelector("#info")) {
  animationInfo();
}

import { animationTexte } from "./animations.js";

if (document.querySelector("#texte-histoire")) {
  animationTexte();
}

if (document.querySelector("#therapie")) {
  animationTherapie();
}

// video
const video = document.getElementById("trailer");
const bouton = document.getElementById("btn-vid");

video.volume = 0.2;


bouton.addEventListener("click", () => {
    if (video.paused) {
        video.play();
        musique.pause();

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

