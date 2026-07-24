var audio;
var playlist;
var tracks;
var current;
var len;
var record;
var albumCovers;

init();

function init() {
    current = 0;
    audio = document.getElementById("audio");
    record = document.getElementById("record");
    playlist = document.getElementById("playlist");
    tracks = Array.from(playlist.getElementsByTagName("li"));
    len = tracks.length;

    albumCovers = Array.from(record.getElementsByTagName("img"));

    audio.volume = 0.10;

    audio.addEventListener("play", function() {
        record.classList.add("active");
    });

    audio.addEventListener("pause", function() {
        record.classList.remove("active");
    });

    audio.addEventListener("ended", function() {
        record.classList.remove("active");
    });

    tracks.forEach(function(track, index) {
        var link = track.querySelector("a");
        if (!link) return;

        link.addEventListener("click", function(e) {
            e.preventDefault();
            current = index;
            run(link);
        });
    });

    audio.addEventListener("ended", function() {
        current = (current + 1) % len;
        var nextLink = tracks[current].querySelector("a");
        run(nextLink);
    });

    run(tracks[current].querySelector("a"));
}

function run(link) {
    if (!link) return;

    audio.src = link.getAttribute("href");
    var parent = link.parentElement;
    current = tracks.indexOf(parent);

    tracks.forEach(function(track) {
        track.classList.toggle("active", track === parent);
    });

    updateAlbumArt(current);

    audio.load();
    audio.play().catch(function() {});
}

function updateAlbumArt(index) {
    albumCovers.forEach(function(cover, coverIndex) {
        cover.classList.toggle("active", coverIndex === index);
    });
}