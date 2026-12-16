// importer la librairie gsap
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(SplitText)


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
  markers: true
});

}

export function animationDate() {

  const tableauDeLettres = SplitText.create("#date", { type: "chars" });
  const tableauDeLettres2 = SplitText.create("#genre", { type: "chars" });

  const tl = gsap.timeline();

  tl.from(tableauDeLettres.chars, {
    visibility: "hidden",
    stagger: 0.1
  })

  .from(tableauDeLettres2.chars, {
    visibility: "hidden",
    stagger: 0.1
  });

}

