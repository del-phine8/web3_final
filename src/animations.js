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

const musique = document.querySelector("#soundtrack")
const btnLecture = document.querySelector("#btn-lecture")

btnLecture.addEventListener("click", () => {
        musique.play();
        musique.volume = 0.4;
    })