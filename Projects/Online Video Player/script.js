const video = document.getElementById("video");

const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const volume = document.getElementById("volume");
const speed = document.getElementById("speed");
const fullScreenBtn = document.getElementById("fullScreenBtn");
const message = document.getElementById("message");

// Play video
playBtn.addEventListener("click", function () {
  video.play()
    .then(() => {
      message.textContent = "";
    })
    .catch(() => {
      message.textContent = "Unable to play video.";
    });
});

// Pause video
pauseBtn.addEventListener("click", function () {
  video.pause();
});

// Volume control
volume.addEventListener("input", function () {
  video.volume = Number(this.value);
});

// Playback speed
speed.addEventListener("change", function () {
  video.playbackRate = Number(this.value);
});

// Fullscreen
fullScreenBtn.addEventListener("click", function () {
  if (video.requestFullscreen) {
    video.requestFullscreen();
  }
});

// Video loading error
video.addEventListener("error", function () {
  message.textContent =
    "Video could not be loaded. Please check your internet connection.";
});

// Initial volume
video.volume = 0.7;