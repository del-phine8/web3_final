import './style.css'
import "./photoswipe.js";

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

// soundtrack
const musique = document.querySelector("#soundtrack")
const btnLecture = document.querySelector("#btn-lecture")

let isPlaying = false;

btnLecture.addEventListener("click", () => {

    if (isPlaying) {
        musique.pause();
        isPlaying = false;
        btnLecture.innerHTML='<span class="icon-play"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-off preview-icon"><path d="M16 9a5 5 0 0 1 .95 2.293"/><path d="M19.364 5.636a9 9 0 0 1 1.889 9.96"/><path d="m2 2 20 20"/><path d="m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11"/><path d="M9.828 4.172A.686.686 0 0 1 11 4.657v.686"/></svg></span>'
    } 
    else {
        musique.volume = 0.6;
        musique.play();
        isPlaying = true;
        btnLecture.innerHTML='<span class="icon-play"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-2 preview-icon"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg></span>'
    }

});