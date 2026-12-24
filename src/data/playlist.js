// Optional BGM (gitignored — drop your own bgm-theme.mp3 into src/assets/audio/)
const bgmModules = import.meta.glob("../assets/audio/bgm-theme.mp3", {
  eager: true,
  import: "default",
});
const colorYourNight = bgmModules["../assets/audio/bgm-theme.mp3"] || "";

/**
 * Portfolio BGM Playlist
 * Add new tracks by dropping an MP3 into ../assets/audio/ and appending an entry here.
 */
export const PLAYLIST = colorYourNight
  ? [
      {
        id: "gentle-groove",
        title: "GENTLE GROOVE",
        artist: "",
        tag: "BGM",
        duration: 154, // 2:34
        src: colorYourNight,
      },
    ]
  : [];
