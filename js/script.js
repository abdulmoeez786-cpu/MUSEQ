var songs = [
    { title: "JHOL", artist: "Maanu and Annural Khalid", artwork: "assets/images/song-1.jfif", src: "assets/songs/song-1.mp3" },
    { title: "ISHQ", artist: "Faheem Abdullah", artwork: "assets/images/song-2.jfif", src: "assets/songs/song-2.mp3" },
    { title: "Dar e Nijat (OST)", artist: "Nabeel Shokat Ali", artwork: "assets/images/song-3.jfif", src: "assets/songs/song-3.mp3" },
    { title: "Wo Bhi Apne Na Hue", artist: "Nusrat Fateh Ali Khan", artwork: "assets/images/song-4.jfif", src: "assets/songs/song-4.mp3" },
    { title: "Allay", artist: "Ali Zafar", artwork: "assets/images/song-5.jpg", src: "assets/songs/song-5.mp3" },
    { title: "For a Reason", artist: "Karan Aujla", artwork: "assets/images/song-6.jfif", src: "assets/songs/song-6.mp3" }
];

var audio = new Audio();
var currentIndex = 0;
var isPlaying = false;

document.addEventListener("DOMContentLoaded", function () {
    createSimplePlayer();
    setupSongCards();
    setupSearch();
});

var playIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';
var pauseIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';
var prevIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="19 20 9 12 19 4 19 20"></polygon><line x1="5" y1="19" x2="5" y2="5" stroke="currentColor" stroke-width="2"></line></svg>';
var nextIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 4 15 12 5 20 5 4"></polygon><line x1="19" y1="5" x2="19" y2="19" stroke="currentColor" stroke-width="2"></line></svg>';
var volIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>';

function createSimplePlayer() {
    var player = document.createElement("div");
    player.className = "music-player";
    player.innerHTML =
        '<div class="player-inner">' +
            '<div class="player-info">' +
                '<img id="player-art" class="player-art" src="' + songs[0].artwork + '" alt="Artwork">' +
                '<div>' +
                    '<div id="player-title" class="player-title">' + songs[0].title + '</div>' +
                    '<div id="player-artist" class="player-artist">' + songs[0].artist + '</div>' +
                '</div>' +
            '</div>' +
            '<div class="player-controls">' +
                '<button type="button" id="prev-btn" class="player-btn" aria-label="Previous">' + prevIcon + '</button>' +
                '<button type="button" id="play-pause-btn" class="player-btn-play" aria-label="Play or Pause">' + playIcon + '</button>' +
                '<button type="button" id="next-btn" class="player-btn" aria-label="Next">' + nextIcon + '</button>' +
            '</div>' +
            '<div class="player-volume">' +
                volIcon +
                '<input type="range" id="volume-bar" class="player-range" min="0" max="1" step="0.1" value="0.8" aria-label="Volume">' +
            '</div>' +
        '</div>';
    document.body.appendChild(player);

    audio.src = songs[0].src;
    audio.volume = 0.8;

    document.getElementById("prev-btn").addEventListener("click", function () {
        var prevIndex = (currentIndex - 1 + songs.length) % songs.length;
        playSong(prevIndex);
    });
    document.getElementById("play-pause-btn").addEventListener("click", togglePlay);
    document.getElementById("next-btn").addEventListener("click", function () {
        var nextIndex = (currentIndex + 1) % songs.length;
        playSong(nextIndex);
    });
    document.getElementById("volume-bar").addEventListener("input", function () {
        audio.volume = this.value;
    });
    audio.addEventListener("error", function () {
        isPlaying = false;
        document.getElementById("play-pause-btn").innerHTML = playIcon;
    });
}

function playSong(index) {
    currentIndex = index;
    var song = songs[currentIndex];
    audio.src = song.src;

    document.getElementById("player-art").src = song.artwork;
    document.getElementById("player-title").textContent = song.title;
    document.getElementById("player-artist").textContent = song.artist;

    audio.play().then(function () {
        isPlaying = true;
        document.getElementById("play-pause-btn").innerHTML = pauseIcon;
    }).catch(function () {
        isPlaying = false;
        document.getElementById("play-pause-btn").innerHTML = playIcon;
    });
}

function togglePlay() {
    var btn = document.getElementById("play-pause-btn");
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
        btn.innerHTML = playIcon;
    } else {
        audio.play().then(function () {
            isPlaying = true;
            btn.innerHTML = pauseIcon;
        }).catch(function () {
            isPlaying = false;
            btn.innerHTML = playIcon;
        });
    }
}

function setupSongCards() {
    var cards = document.querySelectorAll(".song-card");
    for (var i = 0; i < cards.length; i++) {
        cards[i].addEventListener("click", function () {
            var title = this.querySelector(".song-title").textContent;
            for (var j = 0; j < songs.length; j++) {
                if (songs[j].title === title) {
                    playSong(j);
                    break;
                }
            }
        });
    }
}

function setupSearch() {
    var input = document.querySelector(".search-input");
    var cards = document.querySelectorAll(".songs-grid .song-card");
    if (!input || cards.length === 0) return;

    input.addEventListener("input", function () {
        var query = input.value.toLowerCase();
        for (var i = 0; i < cards.length; i++) {
            var title = cards[i].querySelector(".song-title").textContent.toLowerCase();
            var artist = cards[i].querySelector(".song-artist").textContent.toLowerCase();
            if (title.indexOf(query) !== -1 || artist.indexOf(query) !== -1) {
                cards[i].style.display = "block";
            } else {
                cards[i].style.display = "none";
            }
        }
    });
}
