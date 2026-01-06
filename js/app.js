const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxVideo = document.getElementById("lightbox-video");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".media-item").forEach(item => {
  item.addEventListener("click", () => {
    const type = item.dataset.type;
    const src = item.dataset.src;

    lightbox.style.display = "flex";

    if(type === "image") {
      lightboxImg.src = src;
      lightboxImg.style.display = "block";
      lightboxVideo.style.display = "none";
      lightboxVideo.pause();
    } else if(type === "video") {
      lightboxVideo.src = src;
      lightboxVideo.style.display = "block";
      lightboxImg.style.display = "none";
      lightboxVideo.play();
    }
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
  lightboxVideo.pause();
});

lightbox.addEventListener("click", (e) => {
  if(e.target === lightbox) {
    lightbox.style.display = "none";
    lightboxVideo.pause();
  }
});