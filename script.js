// Access elements
const tagline = document.getElementById("tagline");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const video = document.getElementById("tourVideo");

// Change CSS 
if (tagline) {
  tagline.style.color = "#325c80";
}

// Function
function highlightTagline() {
  tagline.style.backgroundColor = "#e0f4ff";
  tagline.style.padding = "8px";
}

// Event listener
if (tagline) {
  tagline.addEventListener("click", highlightTagline);
}

// Video playback controls
if (playBtn && video) {
  playBtn.addEventListener("click", () => video.play());
}

if (pauseBtn && video) {
  pauseBtn.addEventListener("click", () => video.pause());
}

// If statement example
if (video) {
  console.log("Video element loaded and ready.");
}
