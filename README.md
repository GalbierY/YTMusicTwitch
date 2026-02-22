# 🎵 YTMusic Twitch AutoResponder

A Chrome/Brave extension that:

- Automatically detects the current song playing on YouTube Music  
- Listens to your Twitch chat  
- Responds to `!musica` automatically in chat  

No OBS  
No external bot  
No separate program running  

Everything works directly inside your browser.

---

## 🚀 Installation

### 1️⃣ Download the extension folder

Extract the provided `.zip` file anywhere on your computer.

---

### 2️⃣ Install in Chrome or Brave

1. Open in your browser:

   chrome://extensions  
   or  
   brave://extensions  

2. Enable **Developer Mode** (top right corner)
3. Click **Load unpacked**
4. Select the extension folder (ytmusic-extension)

Done ✅

---

## 🔐 Connect to Twitch

1. Click the extension icon
2. Click **Connect**
3. Log in to Twitch
4. Authorize access

If connected, it will show:

🟢 Connected

---

## 🎮 How to Use

1. Open https://music.youtube.com  
2. Play any song  
3. In your Twitch chat, someone types:

   !musica  

The bot will respond:

🎵 Current song: Artist - Song Name

---

## 🔄 If It Stops Working

Your Twitch token may have expired.

If that happens:

1. Click the extension
2. Click **Connect** again

Done.

---

## ⚙️ How It Works (Technical Summary)

- The extension reads the current track using `navigator.mediaSession`
- Connects to Twitch chat via WebSocket (IRC)
- Listens for messages in your channel
- When `!musica` is detected, it replies automatically

Everything runs locally inside your browser.

No external servers are used.

---

## ❓ Notes

- Works only on Chrome and Brave
- You must be logged into Twitch
- You must have YouTube Music open