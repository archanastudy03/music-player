// Getting HTML elements
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-Time");
const duration = document.getElementById("duration");
const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");

// Song array

const songs = [
    {
        title: "Songs One",
        artist: "Artist One",
        src: "songs/song1.mp3",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500"
    },
    {
        title: "Songs Two",
        artist: "Artist Two",
        src: "songs/song2.mp3",
        cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500"
    },
    {
        title: "Songs three",
        artist: "Artist three",
        src: "songs/song3.mp3",
        cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500"
    },
];

let songIndex = 0;

// Load song
function loadSong(index){
    const song = songs[index];

    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    audio.load();
    cover.src = song.cover;
    progress.volume = 0;
    currentTime.textContent ="0.00";
    duration.textContent = "0.00";

    updatePlaylist();
}

// Play song
function playSong(){
    audio.play();
    playBtn.textContent = "⏸"
}

// Pause song
function pauseSong(){
    audio.pause();
    playBtn.textContent = "▸"
}

// Play and Pause button
playBtn.addEventListener("click", () =>{
    if(audio.paused){
        playSong();
    }else{
        pauseSong();
    }
});

// Next song 
function nextSong(){
    songIndex++;

    if(songIndex >= songs.length){
        songIndex = 0;
    }

    loadSong(songIndex);
    playSong();
}
// Previous song 
function previousSong(){
    songIndex--;

    if(songIndex < 0){
        songIndex = songs.length-1;
    }

    loadSong(songIndex);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click",previousSong);

// Format time
function formatTime(time){
    const minutes = Math.floor(time/60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

// Song  duration
audio.addEventListener("loadedmetadata",() => {
    duration.textContent = formatTime(audio.duration);
});

// Update progress bar
audio.addEventListener("timeupdate", () =>{
    if(audio.duration){
        const percentage = (audio.currentTime/audio.duration) * 100;
        progress.volume = percentage;
        currentTime.textContent = formatTime(audio.currentTime);
    }
});

// Seek song using progress bar
progress.addEventListener("input",()=>{
    if(audio.duration){
        audio.currentTime = (progress.volume/100)*audio.duration;
    }
});

// Volume control
volume.addEventListener("input",()=>{
    audio.volume = volume.volue;
});

//AutoPlay next song
audio.addEventListener("ended",nextSong);

// Create playlist
function updatePlaylist(){
    playlist.innerHTML = "";

    songs.forEach((song,index)=>{
        const li  = document.createElement("li");
        li.textContent = `${index + 1}. $ {song.title} - ${song.artist}`;

        if(index === songIndex){
            li.classList.add("active");
        li.classList.add("active");
        }
        li.addEventListener("click",() =>{
            songIndex = index;
            loadSong(songIndex);
            playSong();
        });
        playlist.appendChild(li);
    });
}

// Initial song
loadSong(songIndex);