// script.js

// ================= CUSTOM CURSOR =================

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

});

// ================= GSAP ANIMATIONS =================

gsap.from(".logo",{
  y:-30,
  opacity:0,
  duration:1
});

gsap.from(".nav-links li",{
  y:-30,
  opacity:0,
  duration:1,
  stagger:.1
});

gsap.from(".nav-icons i",{
  y:-30,
  opacity:0,
  duration:1,
  stagger:.1
});

gsap.from(".hero-content",{
  x:-100,
  opacity:0,
  duration:1.5
});

gsap.from(".floating-card",{
  x:100,
  opacity:0,
  duration:1.5
});

// ================= AOS =================

AOS.init({
  duration:1200,
  once:true
});

// ================= PARALLAX =================

window.addEventListener("mousemove",(e)=>{

  const glow1 = document.querySelector(".glow1");
  const glow2 = document.querySelector(".glow2");

  let x = e.clientX / window.innerWidth;
  let y = e.clientY / window.innerHeight;

  glow1.style.transform =
  `translate(${x * 40}px, ${y * 40}px)`;

  glow2.style.transform =
  `translate(${x * -40}px, ${y * -40}px)`;

});