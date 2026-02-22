let lastSong = "";

function getSong() {
    const meta = navigator.mediaSession && navigator.mediaSession.metadata;
    if (!meta) return "";

    const title = meta.title || "";
    const artist = meta.artist || "";

    if (artist && title) return artist + " - " + title;
    return title;
}

setInterval(() => {
    const song = getSong();
    if (song && song !== lastSong) {
        lastSong = song;
        chrome.runtime.sendMessage({ type: "song_update", song: song });
    }
}, 1000);