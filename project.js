const option = document.querySelector(".option");
const link = document.querySelectorAll(".option a");
const underline = document.querySelector(".underline");
const home = document.querySelector(".option .active");

function movingline(link) {
  const linkRect = link.getBoundingClientRect();
  const parentRect = option.getBoundingClientRect();
  const position = linkRect.left - parentRect.left;

  underline.style.width = link.offsetWidth + "px";

  underline.style.transform = `translateX(${position}px)`;
}

link.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    movingline(link);
  });
});

option.addEventListener("mouseleave", () => {
  movingline(home);
});

window.addEventListener("load", () => {
  movingline(home);
});

window.addEventListener("resize", () => {
  movingline(home);
});


// scrolling---

const track = document.querySelector(".landsite")

const image = [...track.children];

[...image].forEach(image => {
 track.appendChild(image.cloneNode(true));

});



//  slideshow -----


const picture = document.querySelectorAll(".active00 img");
console.log(picture);

let curr = 0;

setInterval(() => {
 picture[curr].classList.remove("photos")
curr++;

  if (curr >= picture.length) {
    curr = 0;
  }

  picture[curr].classList.add("photos");
}, 3000);