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
  "785guess",
  "ridgeman5",
  "Reehan144p"
];

/* YouTube channel IDs, used by the "Import uploads" button in the Add songs panel */
window.CHANNELS = {
  "dev420k": "UCEBoDa8Ta394mtgA7qy2YNg",
  "Yeeter Music": "UCUP3jAjr_Q_kmBWZev3SKrw",
  "Rollerblade647": "UCDbdGaTBQHUEE5Qw2qPugvA",
  "Normal Person Be Like": "UCNVMEY7iI35fh19HPAPwA8g",
  "785guess": "UCm41n-A9q1VQ2QR31ozP7uA",
  "ridgeman5": "UCGcAmrGdFcE-0vlvA4T0XLw"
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
{ title: "GIORGOSGIIO BEAT BATTLES TYPA BEAT 2", artist: "dev420k", url: "https://soundcloud.com/dev420k/beat", start: 0 },
{ title: "jordan cracking samme", artist: "Yeeter Music", url: "https://youtube.com./watch?v=YcqxxMhXGoc", start: 0 },
{ title: "Mars", artist: "Rollerblade647", url: "https://youtube.com./watch?v=SPpAZsZStmM&pp=0gcJCUYIAYcqIYzv", start: 0 },
{ title: "Milky Way", artist: "Rollerblade647", url: "https://youtube.com./watch?v=2gCir7prMt4", start: 0 },
{ title: "D'tuxna", artist: "Rollerblade647", url: "https://youtube.com./watch?v=dp2o567DbQY", start: 0 },
{ title: "The Greatest Melody", artist: "Rollerblade647", url: "https://youtube.com./watch?v=ieWZxZu4U2Y", start: 0 },
{ title: "Seedway", artist: "Rollerblade647", url: "https://youtube.com./watch?v=D6N0XHAMqZs", start: 0 },
{ title: "Heading Home", artist: "Rollerblade647", url: "https://youtube.com./watch?v=g2xnsp0Os6w&pp=0gcJCUYIAYcqIYzv", start: 0 },
{ title: "IntroMix", artist: "Rollerblade647", url: "https://youtube.com./watch?v=ncVLq_aV8WA", start: 0 },
{ title: "Are You Sensitive?", artist: "Rollerblade647", url: "https://youtube.com./watch?v=Q-eqNqduCB4", start: 0 },
{ title: "In the Sky", artist: "Rollerblade647", url: "https://youtube.com./watch?v=MKKOLEBDneM", start: 0 },
{ title: "Goofiest Melodiest Bing Chilling Beat", artist: "Rollerblade647", url: "https://youtube.com./watch?v=uMXhIFMLUWM", start: 0 },
{ title: "Good Vibes", artist: "Rollerblade647", url: "https://youtube.com./watch?v=0nLiUY7zkaI", start: 0 },
{ title: "undertaker", artist: "cohmatt", url: "soundcloud.com", start: 0 },
{ title: "omeji", artist: "cohmatt", url: "soundcloud.com", start: 0 },
{ title: "in sam's house right now", artist: "cohmatt", url: "soundcloud.com", start: 0 },
{ title: "L SHOUTS", artist: "cohmatt", url: "soundcloud.com", start: 0 },
{ title: "max fries", artist: "cohmatt", url: "soundcloud.com", start: 0 },
{ title: "yooo rudi (ft. dev420k)", artist: "cohmatt", url: "soundcloud.com", start: 0 },
{ title: "freedom motif ahh beat", artist: "cohmatt", url: "soundcloud.com", start: 0 },
{ title: "two hundred pumped", artist: "cohmatt", url: "soundcloud.com", start: 0 },
{ title: "johnono", artist: "cohmatt", url: "soundcloud.com", start: 0 },
{ title: "ome5 if i should go live", artist: "cohmatt", url: "soundcloud.com", start: 0 },
{ title: "808 telling u sum", artist: "stronkbonk_", url: "soundcloud.com", start: 0 },
{ title: "#vomitingoutdahood", artist: "stronkbonk_", url: "soundcloud.com", start: 0 },
{ title: "if fakemink was", artist: "stronkbonk_", url: "soundcloud.com", start: 0 },
{ title: "makkgin tya beat v1", artist: "stronkbonk_", url: "soundcloud.com", start: 0 },
{ title: "ok", artist: "stronkbonk_", url: "soundcloud.com", start: 0 },
{ title: "Normal Underwater Type Shit", artist: "Normal Person Be Like", url: "https://youtube.com./watch?v=ANXU_t9YA8E", start: 0 },
{ title: "Killer Creeper", artist: "Normal Person Be Like", url: "https://youtube.com./watch?v=M0YOixHj_rk", start: 0 },
{ title: "Crystal Glass", artist: "Normal Person Be Like", url: "https://youtube.com./watch?v=SC2Ezer0kvg", start: 0 },
{ title: "Normal beats a person", artist: "Normal Person Be Like", url: "https://youtube.com./watch?v=9NIEXzPviIM", start: 0 },
{ title: "chill ahh beat", artist: "Normal Person Be Like", url: "https://youtube.com./watch?v=jpf5wZrOlNM", start: 0 },
{ title: "Heavenly Gaze", artist: "Normal Person Be Like", url: "https://youtube.com./watch?v=P8g6wy7yyoc", start: 0 },
{ title: "Spooky October", artist: "Normal Person Be Like", url: "https://youtube.com./watch?v=BOEVPuwkC84", start: 0 },
{ title: "minimum", artist: "785guess", url: "https://youtube.com./watch?v=iTu8w7llF64", start: 0 },
{ title: "yearly", artist: "785guess", url: "https://youtube.com./watch?v=m-v-5WyQxpo", start: 0 },
{ title: "myer", artist: "785guess", url: "https://youtube.com./watch?v=cykd8hNbbXU", start: 0 },
{ title: "Logic", artist: "785guess", url: "https://youtube.com./watch?v=H9FbIEqvywU", start: 0 },
{ title: "union 808s", artist: "785guess", url: "https://youtube.com./watch?v=FOYlrVuV5fc", start: 0 },
{ title: "Soup", artist: "785guess", url: "https://youtube.com./watch?v=awafzUqWF2I", start: 0 },
{ title: "Open House", artist: "785guess", url: "https://youtube.com./watch?v=1ZpBUx41Kqc", start: 0 },
{ title: "Pepsi", artist: "785guess", url: "https://youtube.com./watch?v=OSwx0Pm3Ueo&pp=0gcJCUYIAYcqIYzv", start: 0 },
{ title: "SynthMan5", artist: "785guess", url: "https://youtube.com./watch?v=KEY_UAdgriY", start: 0 },
{ title: "PETERMAN", artist: "785guess", url: "https://youtube.com./watch?v=q7CSQb6xlBs", start: 0 },
{ title: "The One Time", artist: "785guess", url: "https://youtube.com./watch?v=e06VrZPibog&pp=0gcJCUYIAYcqIYzv", start: 0 },
{ title: "Lamp", artist: "785guess", url: "https://youtube.com./watch?v=LTNIf6fxapY", start: 0 },
{ title: "quick lil song before bed", artist: "ridgeman5", url: "https://youtube.com./watch?v=fR-OMS7qqVM", start: 0 },
{ title: "Percussion Construction", artist: "ridgeman5", url: "https://youtube.com./watch?v=cpB_3uuOWos", start: 0 },
{ title: "crystal caverns", artist: "ridgeman5", url: "https://youtube.com./watch?v=xyQvPzb7Rk0", start: 0 },
{ title: "Strings of Sound", artist: "ridgeman5", url: "https://youtube.com./watch?v=qeHTO9ZIOHs", start: 0 },
{ title: "Stick To It", artist: "Reehan144p", url: "https://youtube.com./watch?v=KcGf0i6GFnE", start: 0 },
{ title: "WHAT DA FUH", artist: "dev420k", url: "https://youtube.com./watch?v=Jl_KI6kUrnA", start: 0 },
{ title: "GIORGOSGIIO BEAT BATTLES TYPA BEAT (BASSBOOSTED)", artist: "dev420k", url: "https://youtube.com./watch?v=WnQuSMMb_RY", start: 0 },
{ title: "808 mafia", artist: "dev420k", url: "https://youtube.com./watch?v=x55OCJ0NKUA", start: 0 },
{ title: "dev420k type beat (prod.Rollerblade)", artist: "dev420k", url: "https://youtube.com./watch?v=gH67yqUDtwc", start: 0 },
{ title: "unc ahh beat 3 clean", artist: "dev420k", url: "https://youtube.com./watch?v=M0jW8nrDZm8", start: 0 },
{ title: "union 808s x rin tin tin kid", artist: "dev420k", url: "https://youtube.com./watch?v=tMhddB2dLYU", start: 0 },
{ title: "no visa typa beat", artist: "dev420k", url: "https://youtube.com./watch?v=sYgX7KR94Cg", start: 0 },
{ title: "what happened to the 808s bruh", artist: "dev420k", url: "https://youtube.com./watch?v=LVDwI-C-X4Q", start: 0 },
{ title: "DON'T CLICK PLAY PLEASE (Official Audio)", artist: "dev420k", url: "https://youtube.com./watch?v=r89ksVv-iuw", start: 0 },
{ title: "juan minute by stronkbonk - lil bev version", artist: "dev420k", url: "https://youtube.com./watch?v=896xS8A4KzA", start: 0 }
];
