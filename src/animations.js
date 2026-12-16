// importer la librairie gsap
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText);

// animation scrooltrigger snap au nas de page avec video qui se devoile
export function animationInfo() {

  ScrollTrigger.create({
    trigger: "#info",
    start: "top 50%",
    end: "max",
    snap: {
      snapTo: 1,
      duration: 0.8,
      ease: "power2.inOut"
    },
  });

  gsap.to(".video-reveal", {
    clipPath: "inset(0 0 0% 0)",
    duration: 1.5,
    ease: "power3.inOut",

    scrollTrigger: {
      trigger: ".video-reveal",
      start: "top 80%",
      toggleActions: "play none none reverse"
    }
  });

}


// le texte qui saffiche lettre par lettre
export function animationDate() {

  const tableauDeLettres = SplitText.create("#date", { type: "chars" });
  const tableauDeLettres2 = SplitText.create("#genre", { type: "chars" });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#info",
      start: "top 50%",
      toggleActions: "play none none reverse",
    }
  });

  tl.from(tableauDeLettres.chars, {
    visibility: "hidden",
    stagger: 0.1
  })

  .from(tableauDeLettres2.chars, {
    visibility: "hidden",
    stagger: 0.1
  });

}

// dans la page jeu le texte se devoile ligne par ligne

export function animationTexte() {

  const tableau = SplitText.create("#texte-histoire p", {
    type: "lines",
    mask: "lines"
  });

  const sonClick = document.querySelector("#click");
  sonClick.volume = 0.4;

  //timeline
  const tl = gsap.timeline();

  tableau.lines.forEach((ligne) => {

    tl.call(() => {
      const son = sonClick.cloneNode();
      son.volume = 0.4;
      son.play().catch(error => console.log(error));
    });

    tl.from(ligne, {
      rotationX: -100,
      rotationY: 20,
      y: 80,
      x: -30,
      transformOrigin: "50% 50% -160px",
      opacity: 0,
      filter: "blur(10px)",
      duration: 0.5,
      ease: "power4.in"
    }, ">");

  });

}

export function animationTherapie() {

  ScrollTrigger.create({
    trigger: "#therapie",
    start: "top 50%",
    end: "top",
    snap: {
      snapTo: 1,
      duration: 0.8,
      ease: "power2.inOut",
      
    },
  });

}


// soundtrack
const musique = document.querySelector("#soundtrack")
const btnLecture = document.querySelector("#btn-lecture")

let isPlaying = false;

btnLecture.addEventListener("click", () => {

    if (isPlaying) {
        musique.pause();
        isPlaying = false;
        btnLecture.innerHTML='<span class="icon-play"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-off preview-icon"><path d="M16 9a5 5 0 0 1 .95 2.293"/><path d="M19.364 5.636a9 9 0 0 1 1.889 9.96"/><path d="m2 2 20 20"/><path d="m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11"/><path d="M9.828 4.172A.686.686 0 0 1 11 4.657v.686"/></svg></svg></span>'
    } 
    else {
        musique.volume = 0.6;
        musique.play();
        isPlaying = true;
        btnLecture.innerHTML='<span class="icon-play"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-2 preview-icon"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg></span>'
    }

});

gsap.to("#ligne-reveal", {
  scaleX: 1,
  duration: 1.5,
  ease: "power2.out",
  transformOrigin: "left center",
  

  scrollTrigger: {
    trigger: "#ligne-reveal",
    start: "bottom 80%",
    toggleActions: "play none none reverse",
  }
});