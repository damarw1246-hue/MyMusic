const songs = [
  {
    title: "NO GOD",
    src: "musik/lagu1.mp3",
    cover: "cover/cover1.jpg"
  },
  {
    title: "Odoru Ponpokorin",
    src: "musik/lagu2.mp3",
    cover: "cover/cover2.jpg"
  },
  {
    title: "Sky walking",
    src: "musik/lagu3.mp3",
    cover: "cover/cover3.jpg"
  }
];

const audio = document.getElementById("audio");
const playlist = document.getElementById("playlist");
const coverImg = document.getElementById("cover");
const titleText = document.getElementById("song-title");

playBtn.onclick = () => {
  if (audio.paused) {
    audio.play();
    playBtn.innerHTML = "&#10074;&#10074;"; // pause
  } else {
    audio.pause();
    playBtn.innerHTML = "&#9658;"; // play
  }
};


nextBtn.onclick = () => {
  currentIndex++;
  if (currentIndex >= songs.length) {
    currentIndex = 0;
  }
  loadSong(currentIndex);
  playBtn.innerHTML = "&#10074;&#10074;";
};


prevBtn.onclick = () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = songs.length - 1;
  }
  loadSong(currentIndex);
  playBtn.innerHTML = "&#10074;&#10074;";
};

songs.forEach((song, index) => {
  const li = document.createElement("li");
  li.textContent = song.title;

  li.addEventListener("click", () => {
    audio.src = song.src;
    audio.play();
    coverImg.src = song.cover;
    titleText.textContent = song.title;
  });

  playlist.appendChild(li);
});