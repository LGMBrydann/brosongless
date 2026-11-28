/* ------------------------------------------------------------------
   YOUR COMMUNITY'S SONG LIST  (edit this file, or use the in-page
   "Add songs" button and then Export to paste results here)

   Each song:
     title  – exact song name (this is what players type/pick)
     artist – must match one of ARTISTS below
     url    – a YouTube / YouTube Music link, or a SoundCloud track link
              (leave "" if you don't have it yet: the song still shows
               up in the guess list but won't be picked as a mystery song)
     start  – optional, seconds into the track where the clip starts
   ------------------------------------------------------------------ */

window.CONFIG = {
  name: "Broooo",          // shown in the header: "<name> Songless"
  tagline: "Guess the track from the tiniest snippet."
};

window.ARTISTS = [
  "dev420k",
  "cohmatt",
  "Yeeter Music",
  "Rollerblade647",
  "stronkbonk_",
  "Normal Person Be Like",
  "785guess"
];

/* YouTube channel IDs, used by the "Import uploads" button in the Add songs panel */
window.CHANNELS = {
  "dev420k": "UCEBoDa8Ta394mtgA7qy2YNg",
  "Yeeter Music": "UCUP3jAjr_Q_kmBWZev3SKrw",
  "Rollerblade647": "UCDbdGaTBQHUEE5Qw2qPugvA",
  "Normal Person Be Like": "UCNVMEY7iI35fh19HPAPwA8g",
  "785guess": "UCm41n-A9q1VQ2QR31ozP7uA"
};

window.SONGS = [
  /* ---- dev420k (titles from his SoundCloud; add the track links) ---- */
  { title: "SLANDER AUDIO TYPA BEAT 3", artist: "dev420k", url: "https://soundcloud.com/dev420k/satb-3", start: 0 },
  { title: "slander audio typa beat", artist: "dev420k", url: "https://soundcloud.com/dev420k/satb", start: 0 },
  { title: "I couldnt care less", artist: "dev420k", url: "https://soundcloud.com/dev420k/iccl", start: 0 },
  { title: "briiii", artist: "dev420k", url: "https://soundcloud.com/dev420k/briiii", start: 0 },
  { title: "glorp", artist: "dev420k", url: "https://soundcloud.com/dev420k/glorp", start: 0 },
  { title: "first beat on fl studio", artist: "dev420k", url: "https://soundcloud.com/dev420k/first-beat-on-fl-studio", start: 0 },
  { title: "LAST BEAT MADE ON THE BIG BANDLAB", artist: "dev420k", url: "https://soundcloud.com/dev420k/lastbeatmadeonthebigbandlab", start: 0 },
  { title: "bro boogithy", artist: "dev420k", url: "https://soundcloud.com/dev420k/boogithy", start: 0 },
  { title: "random beat 2", artist: "dev420k", url: "https://soundcloud.com/dev420k/beat2", start: 0 },
  { title: "random beat", artist: "dev420k", url: "https://soundcloud.com/dev420k/beat", start: 0 },
  { title: "random beat 3", artist: "dev420k", url: "https://soundcloud.com/dev420k/beat3", start: 0 },
  { title: "GIORGOSGIIO BEAT BATTLES TYPA BEAT 2", artist: "dev420k", url: "https://soundcloud.com/dev420k/gio", start: 0 },

  /* ---- add the others the same way, e.g. ----
  , { title: "Song name", artist: "cohmatt", url: "https://soundcloud.com/cohmatt/song-name", start: 0 }
  , { title: "Other song", artist: "Yeeter Music", url: "https://music.youtube.com/watch?v=XXXXXXXXXXX", start: 12 }
  */
];
