const clientId = "8m38n0yghsljhqpxnryhin2715s9ep";

const statusEl = document.getElementById("status");
const loginBtn = document.getElementById("login");
const logoutBtn = document.getElementById("logout");

function updateStatus() {
    chrome.storage.local.get(["token"], (data) => {
        if (data.token) {
            statusEl.innerText = "Connected";
        } else {
            statusEl.innerText = "Disconnected";
        }
    });
}

loginBtn.onclick = () => {

    const redirectUri = chrome.identity.getRedirectURL();

    const authUrl =
        "https://id.twitch.tv/oauth2/authorize" +
        "?response_type=token" +
        "&client_id=" + clientId +
        "&redirect_uri=" + encodeURIComponent(redirectUri) +
        "&scope=chat:read+chat:edit";

    chrome.identity.launchWebAuthFlow(
        { url: authUrl, interactive: true },
        (redirectedTo) => {

            if (chrome.runtime.lastError || !redirectedTo) {
                console.error(chrome.runtime.lastError);
                return;
            }

            const hash = new URL(redirectedTo).hash;
            const token = new URLSearchParams(hash.substring(1)).get("access_token");

            if (!token) return;

            chrome.storage.local.set({ token: token }, () => {
                updateStatus();
                chrome.runtime.sendMessage({ type: "reconnect" });
            });
        }
    );
};

logoutBtn.onclick = () => {
    chrome.storage.local.remove(["token"], () => {
        updateStatus();
        chrome.runtime.sendMessage({ type: "disconnect" });
    });
};

updateStatus();