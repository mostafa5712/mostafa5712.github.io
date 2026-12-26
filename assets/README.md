# Assets Folder

Drop your personal media files right here — **no code changes needed** if you keep the default filenames below. You can also change the file paths or add a fallback background image inside [`../config.js`](../config.js).

## Expected Files

| File | Purpose | Recommended Specs |
| :--- | :--- | :--- |
| `avatar.png` | Profile picture inside the glowing circular avatar ring | Square `512x512` PNG/WebP/JPG (< 1 MB). Until you add one, the site gracefully displays `avatar-placeholder.svg`. |
| `bg.mp4` | Fullscreen looping muted background video | `1920x1080` MP4 (H.264, `yuv420p`, **no audio track** to save size), 8–20 seconds seamless loop, ideally **under 10–15 MB** for instant loading on GitHub Pages. |
| `music.mp3` | Background audio track played on click-to-enter | MP3 (128–192 kbps) or OGG/M4A, ideally **under 8–10 MB**. Update `media.music.title` and `media.music.artist` in `config.js`. |

## Optional Fallback Image

If you don't want a video (or want an instant fallback while `bg.mp4` loads / on missing video), place an image here (e.g. `bg.jpg` or `bg.webp`) and set:

```js
media: {
  backgroundVideo: "assets/bg.mp4",
  backgroundImage: "assets/bg.jpg",
}
```

## Quick Optimization Tips (FFmpeg)

Compress a background video for fast GitHub Pages loading (muted H.264):

```bash
ffmpeg -i input.mp4 -an -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart assets/bg.mp4
```

Compress an audio track to a clean 128 kbps MP3:

```bash
ffmpeg -i input.wav -c:a libmp3lame -b:a 128k assets/music.mp3
```

## Live Discord Presence (Lanyard)

To enable real-time Discord status, game activity, and Spotify listening progress:

1. Join the Lanyard Discord server: https://discord.gg/lanyard
2. Enable **Developer Mode** in Discord (`Settings -> Advanced -> Developer Mode`).
3. Right-click your profile and select **Copy User ID**.
4. Paste that ID into `discord.userId` inside `config.js`.

## GitHub Pages Note

Keep every file under **100 MB** (GitHub's hard file size limit). Keeping `bg.mp4` under ~15 MB and `music.mp3` under ~10 MB ensures your site stays fast for visitors on desktop and mobile.
