const audio = document.getElementById("audio");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const progressBar = document.getElementById("progressBar");
const currentTimeDisplay = document.getElementById("currentTime");
const durationDisplay = document.getElementById("duration");

const volumeBar = document.getElementById("volumeBar");
const speedSelect = document.getElementById("speedSelect");

const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");
const albumImage = document.getElementById("albumImage");

const playlist = document.getElementById("playlist");
const waveContainer = document.getElementById("waveContainer");

const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");


// Playlist
const songs = [
  {
    title: "Dreams in Motion",
    artist: "Ambient Collection",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=700"
  },
  {
    title: "Peaceful Moments",
    artist: "Nature Sounds",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700"
  },
  {
    title: "Evening Breeze",
    artist: "Relaxing Music",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700"
  }
];

let currentSong = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;


// Format Time
function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}


// Load Song
function loadSong(index) {
  currentSong = index;

  const song = songs[currentSong];

  audio.src = song.src;

  songTitle.textContent = song.title;
  artistName.textContent = song.artist;
  albumImage.src = song.image;

  currentTimeDisplay.textContent = "0:00";
  durationDisplay.textContent = "0:00";
  progressBar.value = 0;

  document.querySelectorAll(".track-item").forEach((track, i) => {
    track.classList.toggle("active", i === currentSong);
  });

  audio.load();
}


// Play Audio
async function playAudio() {
  try {
    await audio.play();
  } catch (error) {
    isPlaying = false;
    updatePlayButton();
    alert("Unable to play this audio. Please check your internet connection.");
  }
}


// Play / Pause
playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playAudio();
  } else {
    audio.pause();
  }
});


// Update Playback UI
function updatePlayButton() {
  isPlaying = !audio.paused;

  playBtn.textContent = isPlaying ? "Ⅱ" : "▶";
  playBtn.setAttribute("aria-label", isPlaying ? "Pause" : "Play");

  waveContainer.classList.toggle("playing", isPlaying);
}

audio.addEventListener("play", updatePlayButton);
audio.addEventListener("pause", updatePlayButton);


// Update Progress
audio.addEventListener("timeupdate", () => {
  if (!Number.isFinite(audio.duration)) return;

  const progress = (audio.currentTime / audio.duration) * 100;

  progressBar.value = progress;

  currentTimeDisplay.textContent = formatTime(audio.currentTime);
});


// Audio Duration
audio.addEventListener("loadedmetadata", () => {
  durationDisplay.textContent = formatTime(audio.duration);
});


// Seek Audio
progressBar.addEventListener("input", () => {
  if (!Number.isFinite(audio.duration)) return;

  audio.currentTime =
    (progressBar.value / 100) * audio.duration;
});


// Volume
audio.volume = 0.7;

volumeBar.addEventListener("input", () => {
  audio.volume = Number(volumeBar.value);
});


// Playback Speed
speedSelect.addEventListener("change", () => {
  audio.playbackRate = Number(speedSelect.value);
});


// Next Song
function nextSong() {
  if (isShuffle && songs.length > 1) {
    let randomIndex;

    do {
      randomIndex = Math.floor(Math.random() * songs.length);
    } while (randomIndex === currentSong);

    currentSong = randomIndex;

  } else {
    currentSong = (currentSong + 1) % songs.length;
  }

  loadSong(currentSong);
  playAudio();
}


// Previous Song
function previousSong() {
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }

  currentSong =
    (currentSong - 1 + songs.length) % songs.length;

  loadSong(currentSong);
  playAudio();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", previousSong);


// Track Ended
audio.addEventListener("ended", () => {
  if (isRepeat) {
    audio.currentTime = 0;
    playAudio();
  } else {
    nextSong();
  }
});


// Playlist Selection
playlist.addEventListener("click", event => {
  const track = event.target.closest(".track-item");

  if (!track) return;

  const index = Number(track.dataset.index);

  loadSong(index);
  playAudio();
});


// Shuffle
shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;

  shuffleBtn.classList.toggle("active", isShuffle);
  shuffleBtn.setAttribute("aria-pressed", String(isShuffle));
});


// Repeat
repeatBtn.addEventListener("click", () => {
  isRepeat = !isRepeat;

  repeatBtn.classList.toggle("active", isRepeat);
  repeatBtn.setAttribute("aria-pressed", String(isRepeat));
});


// More Options
document.getElementById("moreBtn").addEventListener("click", () => {
  alert(
    `Now Playing: ${songs[currentSong].title}\nArtist: ${songs[currentSong].artist}`
  );
});


// Audio Error
audio.addEventListener("error", () => {
  if (audio.currentSrc) {
    uploadError();
  }
});

function uploadError() {
  songTitle.textContent = "Audio unavailable";
  artistName.textContent = "Try another track";
  updatePlayButton();
}


// Initialize
loadSong(0);
audio.volume = 0.7;