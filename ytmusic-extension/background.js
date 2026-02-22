let currentSong = "Unknown";
let socket = null;
let username = null;
let clientId = "8m38n0yghsljhqpxnryhin2715s9ep";

chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === "song_update") {
        currentSong = msg.song;
    }

    if (msg.type === "reconnect") {
        initConnection();
    }

    if (msg.type === "disconnect") {
        if (socket) socket.close();
    }
});

function initConnection() {
    chrome.storage.local.get(["token"], (data) => {
        if (!data.token) return;

        fetch("https://api.twitch.tv/helix/users", {
            headers: {
                "Authorization": "Bearer " + data.token,
                "Client-Id": clientId
            }
        })
        .then(res => {
            if (res.status === 401) {
                chrome.storage.local.remove(["token"]);
                return;
            }
            return res.json();
        })
        .then(data => {
            if (!data || !data.data) return;
            username = data.data[0].login;
            openIRC(data.token);
        })
        .catch(() => {
            chrome.storage.local.remove(["token"]);
        });
    });
}

function openIRC(token) {

    socket = new WebSocket("wss://irc-ws.chat.twitch.tv:443");

    socket.onopen = () => {
        socket.send("PASS oauth:" + token);
        socket.send("NICK " + username);
        socket.send("JOIN #" + username);
    };

    socket.onmessage = (event) => {

        if (event.data.includes("PING")) {
            socket.send("PONG :tmi.twitch.tv");
        }

        if (event.data.includes("PRIVMSG")) {
            if (event.data.toLowerCase().includes("!musica") || event.data.toLowerCase().includes("!music")) {
                socket.send(
                    "PRIVMSG #" + username + " : Current music: " + currentSong
                );
            }
        }
    };

    socket.onclose = () => {
        chrome.storage.local.remove(["token"]);
    };
}

initConnection();