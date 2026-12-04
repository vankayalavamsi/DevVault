const songs = [
  {
    title: "Kesariya",
    artist: "Arijit Singh",
    videoId: "P7yRYiBiV3g"
  },
  {
    title: "Chaleya",
    artist: "Arijit Singh & Shilpa Rao",
    videoId: "VAdGW7QDJiU"
  }
];

const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");

const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const volumeControl = document.getElementById("volumeControl");
const playlist = document.getElementById("playlist");

let currentSongIndex = 0;
let player;

// Load YouTube API
const tag = document.createElement("script");

tag.src = "https://www.youtube.com/iframe_api";

document.body.appendChild(tag);

// Initialize YouTube Player
window.onYouTubeIframeAPIReady = function () {

  player = new YT.Player("youtubePlayer", {
    height: "250",
    width: "100%",

    videoId: songs[0].videoId,

    playerVars: {
      playsinline: 1
    },

    events: {
      onReady: function () {
        player.setVolume(100);
        renderPlaylist();
      },

      onStateChange: function (event) {
        if (event.data === YT.PlayerState.ENDED) {
          nextSong();
        }
      }
    }
  });

};

// Load selected song
function loadSong(index) {

  currentSongIndex = index;

  const song = songs[index];

  songTitle.textContent = song.title;
  artistName.textContent = song.artist;

  player.loadVideoById(song.videoId);

  renderPlaylist();
}

// Display playlist
function renderPlaylist() {

  playlist.innerHTML = "";

  songs.forEach((song, index) => {

    const item = document.createElement("li");

    item.textContent = `${song.title} - ${song.artist}`;

    if (index === currentSongIndex) {
      item.classList.add("active");
    }

    item.addEventListener("click", function () {
      loadSong(index);
    });

    playlist.appendChild(item);

  });

}

// Play
playBtn.addEventListener("click", function () {
  if (player) player.playVideo();
});

// Pause
pauseBtn.addEventListener("click", function () {
  if (player) player.pauseVideo();
});

// Previous song
prevBtn.addEventListener("click", function () {

  const index =
    (currentSongIndex - 1 + songs.length) % songs.length;

  loadSong(index);

});

// Next song
function nextSong() {

  const index =
    (currentSongIndex + 1) % songs.length;

  loadSong(index);

}

nextBtn.addEventListener("click", nextSong);

// Volume
volumeControl.addEventListener("input", function () {

  if (player) {
    player.setVolume(Number(this.value));
  }

});