export type GenreId =
  | 'scifi-upsc'
  | 'crying-romance'
  | 'bollywood-cult'
  | 'rudra-hates'
  | 'binge-shows';

export type SpeakerId = 'rabia' | 'rudra' | 'anshul' | 'anshul-k' | 'vinay';

export interface ChatReply {
  speaker: SpeakerId;
  text: string;
}

export interface GenreInfo {
  id: GenreId;
  label: string;
  tagline: string;
  center: [number, number, number];
}

export interface PersonNodeData {
  id: SpeakerId;
  name: string;
  role: 'primary' | 'cameo';
  subtitle: string;
  position: [number, number, number];
}

export interface MovieNodeData {
  id: string;
  title: string;
  genreId: GenreId;
  vetoedBy?: ('rudra' | 'rabia')[];
  /** Who brought it up or championed it most */
  speakers: SpeakerId[];
  /** Punchy 1-liner shown on hover */
  quickQuote: string;
  /** Actual replies from the 2 AM chat */
  replies: ChatReply[];
}

export interface MovieEdge {
  source: string;
  target: string;
  reason?: string;
}

export const PEOPLE: PersonNodeData[] = [
  {
    id: 'rabia',
    name: 'Rabia',
    role: 'primary',
    subtitle: 'Main Curator · Put Maharashtra in South India',
    position: [-165, 75, 110],
  },
  {
    id: 'rudra',
    name: 'Rudra',
    role: 'primary',
    subtitle: 'Chief Critic · Either "Jannat" or "Chii 🤮"',
    position: [165, -60, 110],
  },
  {
    id: 'anshul',
    name: 'Anshul 🔫',
    role: 'cameo',
    subtitle: 'Spectator · Watchlist notes & Irrfan worship',
    position: [0, 145, -135],
  },
  {
    id: 'anshul-k',
    name: 'Anshul K.',
    role: 'cameo',
    subtitle: 'Evening Cameo · Dune + IPE planner',
    position: [-115, 130, -120],
  },
  {
    id: 'vinay',
    name: 'Vinay',
    role: 'cameo',
    subtitle: '2 AM Cameo · Drops random bangers & vanishes',
    position: [35, -145, -135],
  },
];

export const GENRES: GenreInfo[] = [
  {
    id: 'scifi-upsc',
    label: 'Sci-Fi & "Education"',
    tagline: 'Watched strictly for UPSC & nuclear deterrence',
    center: [-105, 95, -25],
  },
  {
    id: 'crying-romance',
    label: 'Crying & Romance',
    tagline: 'Trauma, tears & forgotten ice-skating scenes',
    center: [110, 90, -25],
  },
  {
    id: 'bollywood-cult',
    label: 'Bollywood & Cult',
    tagline: 'Dev.D role models, Irrfan worship & Chambal',
    center: [0, 0, 110],
  },
  {
    id: 'rudra-hates',
    label: 'Rudra Vetoed',
    tagline: 'Instant bans & Bhansali slander',
    center: [115, -95, 10],
  },
  {
    id: 'binge-shows',
    label: 'Binge Shows & Sitcoms',
    tagline: 'Mealtime comedy & Team Klaus wallpaper',
    center: [-110, -85, -35],
  },
];

export const MOVIES: MovieNodeData[] = [
  // --- SCI-FI & "EDUCATION" ---
  {
    id: 'dune',
    title: 'Dune 1, 2 & 3',
    genreId: 'scifi-upsc',
    speakers: ['rabia', 'rudra', 'anshul-k'],
    quickQuote: 'Rudra: "education purpose — nuclear deterrence"',
    replies: [
      { speaker: 'rabia', text: 'dune 1-2 dono hai merepe, batao kab dekhna hai' },
      { speaker: 'anshul-k', text: 'kl ipe conplete ho jaye ga, dune bhi ho jaye gi' },
      { speaker: 'rudra', text: 'Because, in that, there is political science, nuclear deterrence etc' },
    ],
  },
  {
    id: 'dark',
    title: 'Dark',
    genreId: 'scifi-upsc',
    speakers: ['rabia', 'rudra', 'anshul'],
    quickQuote: 'Rudra: "Haar maan jate h bachche like upsc m"',
    replies: [
      { speaker: 'rudra', text: 'Mera first web series thi wo — Mene to notes bnaye the uske' },
      { speaker: 'rabia', text: 'covid ke time pe pagal hogye the, analysis videos dekhti thi 🤯' },
      { speaker: 'rudra', text: 'Dark most perfect show h — Haar maan jate h bachche like upsc m' },
      { speaker: 'anshul', text: 'loved dark (shayad pehli webseries thi)' },
    ],
  },
  {
    id: 'black-mirror',
    title: 'Black Mirror',
    genreId: 'scifi-upsc',
    speakers: ['vinay'],
    quickQuote: 'Vinay drops "Black mirror" at 10:58 PM and disappears',
    replies: [{ speaker: 'vinay', text: 'Black mirror' }],
  },
  {
    id: 'stranger-things',
    title: 'Stranger Things',
    genreId: 'scifi-upsc',
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rabia: "if stranger things were in india parody dekhi hai?"',
    replies: [
      { speaker: 'rudra', text: 'most engaging 3 shows: Got, Stranger things, Tvd' },
      { speaker: 'rabia', text: 'if stranger things were in india krke parody video hai yt me' },
    ],
  },
  {
    id: 'godzilla-kong',
    title: 'Godzilla vs. Kong',
    genreId: 'scifi-upsc',
    speakers: ['rudra'],
    quickQuote: 'Rudra: "Godzilla dekhta hu Vs kong wali (Likee sci fi)"',
    replies: [{ speaker: 'rudra', text: 'Godzilla dekhta hu Vs kong wali' }],
  },

  // --- CRYING & ROMANCE ---
  {
    id: 'it-ends-with-us',
    title: 'It Ends With Us / Ugly Love',
    genreId: 'crying-romance',
    vetoedBy: ['rabia'],
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rabia: "saari smuts — plot bekar hi hota"',
    replies: [
      { speaker: 'rudra', text: 'Ugly love, It ends and starts — har baar emotional kr deta h' },
      { speaker: 'rabia', text: 'smut writers chorke koi aur? it ends with us ke baad plot bekar hi hota' },
    ],
  },
  {
    id: 'verity',
    title: 'Verity',
    genreId: 'crying-romance',
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rabia: "Verity dekho gays" · Rudra: "Wdym by gays"',
    replies: [
      { speaker: 'rabia', text: 'Verity dekho gays' },
      { speaker: 'rudra', text: 'Wdym by gays' },
      { speaker: 'rabia', text: 'ye verity ek lauta exceptional hai uska — smut writers chorke koi aur?' },
    ],
  },
  {
    id: 'fault-in-our-stars',
    title: 'The Fault in Our Stars',
    genreId: 'crying-romance',
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rudra: "Sabse jyada isi n rulaya h" (confused with Five Feet Apart)',
    replies: [
      { speaker: 'rudra', text: 'Sabse jyada isi n rulaya h' },
      { speaker: 'rabia', text: 'sameee' },
      { speaker: 'rudra', text: 'Dono mix ho gyi h' },
    ],
  },
  {
    id: 'five-feet-apart',
    title: 'Five Feet Apart',
    genreId: 'crying-romance',
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rudra: "Shayad usme tha ice skating 🤔"',
    replies: [
      { speaker: 'rudra', text: 'Ek yaad h five feet apart — Shayad usme tha ice skating 🤔' },
      { speaker: 'rabia', text: 'uska ending song anchor — wo bhi rulaya bohot' },
    ],
  },
  {
    id: 'eternal-sunshine',
    title: 'Eternal Sunshine',
    genreId: 'crying-romance',
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rabia: "evergreen hai" · Rudra: "Boht tagdi hh"',
    replies: [
      { speaker: 'rabia', text: 'eternal sunshine — ye bhi evergreen hai' },
      { speaker: 'rudra', text: 'Boht tagdi hh' },
    ],
  },
  {
    id: '500-days-summer',
    title: '500 Days of Summer',
    genreId: 'crying-romance',
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rudra: "Mere liye og h"',
    replies: [
      { speaker: 'rabia', text: '500 days summer' },
      { speaker: 'rudra', text: 'Mere liye og h' },
    ],
  },
  {
    id: 'la-la-land',
    title: 'La La Land',
    genreId: 'crying-romance',
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rudra: "Emotion h wo to"',
    replies: [
      { speaker: 'rabia', text: 'la la land toh 🥹' },
      { speaker: 'rudra', text: 'Emotion h wo to' },
    ],
  },
  {
    id: 'the-notebook',
    title: 'The Notebook',
    genreId: 'crying-romance',
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rudra: "aaj bhi tele m download h"',
    replies: [
      { speaker: 'rudra', text: 'one of my fav aaj bhi tele m download h' },
      { speaker: 'rabia', text: 'he built her dream house' },
    ],
  },
  {
    id: 'before-sunrise',
    title: 'Before Sunrise',
    genreId: 'crying-romance',
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rabia: "before sunset? sunrise**** — dekhna padega ab"',
    replies: [
      { speaker: 'rabia', text: 'before sunset? sunrise ****' },
      { speaker: 'rudra', text: 'No idea' },
      { speaker: 'rabia', text: 'whaaaa dekhna padega ab' },
    ],
  },
  {
    id: 'blue-valentine',
    title: 'Blue Valentine',
    genreId: 'crying-romance',
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rabia: "yess chaotic love"',
    replies: [
      { speaker: 'rudra', text: 'Blue valentine' },
      { speaker: 'rabia', text: 'yess chaotic love' },
    ],
  },
  {
    id: 'ruposh',
    title: 'Ruposh',
    genreId: 'crying-romance',
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rudra: "Any Pakistan cinema fan — ruposh meri top movies m h"',
    replies: [
      { speaker: 'rudra', text: 'Any Pakistan cinema fan — ruposh meri top movies m h' },
      { speaker: 'rabia', text: 'pakistani drama fan here' },
    ],
  },

  // --- BOLLYWOOD & CULT ---
  {
    id: 'dev-d',
    title: 'Dev.D',
    genreId: 'bollywood-cult',
    vetoedBy: ['rabia'],
    speakers: ['rudra', 'rabia', 'anshul'],
    quickQuote: 'Rudra: "Mera role model h wo" · Rabia: "hatt nashedi · bhak"',
    replies: [
      { speaker: 'rudra', text: 'Mera role model h wo — Waisa hi bnna h, Especially wo car wala scene' },
      { speaker: 'rabia', text: 'hatt nashedi — dev d dekhkr mereko trauma hua tha, dhoka deta haina — bhak' },
      { speaker: 'anshul', text: 'Iskeee gaane sune hainn how’s the movieee — woww added' },
    ],
  },
  {
    id: 'tumbbad',
    title: 'Tumbbad',
    genreId: 'bollywood-cult',
    speakers: ['rabia', 'rudra', 'anshul'],
    quickQuote: 'Rabia: "south india me hai MH — there are two india"',
    replies: [
      { speaker: 'rabia', text: 'ek south indian movie thi jiske monster ke pet se sona nikalta hai' },
      { speaker: 'anshul', text: 'Tumbaad' },
      { speaker: 'rudra', text: 'Marathi h wo' },
      { speaker: 'rabia', text: 'haan south india me hai MH — there are two india: india and south india 😂' },
    ],
  },
  {
    id: 'bhaag-milkha-bhaag',
    title: 'Bhaag Milkha Bhaag',
    genreId: 'bollywood-cult',
    speakers: ['anshul', 'rudra', 'rabia'],
    quickQuote: 'Anshul: "Bhaag Milkhaaa Bhaaaaggg!!" · Rudra: "universal h"',
    replies: [
      { speaker: 'anshul', text: 'gem he is. Bhaag Milkhaaa Bhaaaaggg!! / Ooooooo Rangreeeezzzzz' },
      { speaker: 'rudra', text: 'Wo to fir legendary h — Y to shayad universal h' },
      { speaker: 'rabia', text: 'oo rangrez' },
    ],
  },
  {
    id: 'om-shanti-om',
    title: 'Om Shanti Om',
    genreId: 'bollywood-cult',
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rudra: "Y to jannat h"',
    replies: [
      { speaker: 'rabia', text: 'om shanti om?' },
      { speaker: 'rudra', text: 'Y to jannat h' },
    ],
  },
  {
    id: '120-bahadur',
    title: '120 Bahadur',
    genreId: 'bollywood-cult',
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Started as a war film, turned into a Haryana vs. MP/Rajasthan Yadav debate',
    replies: [
      { speaker: 'rudra', text: 'pehle din pehla show dekha tha — Anshul bhai dekhna, hamare kom k upr h' },
      { speaker: 'rabia', text: '😂😂 kuch bhiii — yadavs haryana wale the usme' },
      { speaker: 'rudra', text: 'Even chambal is binding factor for Rajasthan and mp' },
    ],
  },
  {
    id: 'paan-singh-tomar',
    title: 'Paan Singh Tomar',
    genreId: 'bollywood-cult',
    speakers: ['rabia', 'rudra', 'anshul'],
    quickQuote: 'Anshul: "irrfan khan already added (i just love him)"',
    replies: [
      { speaker: 'rabia', text: 'chambal se paan singh tomar yaad agya' },
      { speaker: 'rudra', text: 'Anshull bhai paan singh tomar add kr lo' },
      { speaker: 'anshul', text: 'irrfan khan already added (i just love him)' },
    ],
  },
  {
    id: 'lunchbox',
    title: 'The Lunchbox',
    genreId: 'bollywood-cult',
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rabia: "aise hi koi letter likhde mereko library me @Anshul iykyk"',
    replies: [
      { speaker: 'rudra', text: 'lunchbox' },
      { speaker: 'rabia', text: '🤝🏽🤝🏽🤝🏽 aise hi koi letter likhde mereko library me @Anshul iykyk' },
    ],
  },
  {
    id: 'karwaan',
    title: 'Karwaan',
    genreId: 'bollywood-cult',
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rabia: "pyaari hai movie — pihu type"',
    replies: [
      { speaker: 'rudra', text: 'Aur wo nyi wali carvaan — Haa dqs h naa' },
      { speaker: 'rabia', text: 'pyaari hai movie pihu type — uski car collection dekhi hai???' },
    ],
  },
  {
    id: 'shahid-mixup',
    title: 'Shahid (vs. R... Rajkumar)',
    genreId: 'bollywood-cult',
    speakers: ['rabia', 'rudra', 'anshul'],
    quickQuote: 'Rabia meant Rajkummar Rao lawyer film; Rudra thought Sonu Sood',
    replies: [
      { speaker: 'rabia', text: 'shahid hai wo movie ka naam — rajkumar raoooo, lawyer ki kahani' },
      { speaker: 'rudra', text: 'Shahid ne crazy role kiya h villain sonu sood h na — R rajkumar m' },
      { speaker: 'anshul', text: 'R tripple dot Rajkumar' },
    ],
  },
  {
    id: 'mulk',
    title: 'Mulk ("milk")',
    genreId: 'bollywood-cult',
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rabia: "milk — mulk**"',
    replies: [
      { speaker: 'rabia', text: 'taapse pannuh lawyer hoti hai, us Vs them wala dialogue' },
      { speaker: 'rudra', text: 'Mulk' },
      { speaker: 'rabia', text: 'milk / mulk**' },
    ],
  },
  {
    id: 'udaan',
    title: 'Udaan',
    genreId: 'bollywood-cult',
    speakers: ['vinay', 'rabia', 'rudra'],
    quickQuote: 'Vinay drops lyrics · Rudra thought it was the Colors TV serial',
    replies: [
      { speaker: 'vinay', text: 'Beparwah rang ka jaaya / Chitt laage na... (Udaan)' },
      { speaker: 'rabia', text: 'udaan??' },
      { speaker: 'rudra', text: 'Nhiii — Serial dekha h' },
    ],
  },
  {
    id: 'a-wednesday',
    title: 'A Wednesday!',
    genreId: 'bollywood-cult',
    speakers: ['anshul', 'rabia', 'rudra'],
    quickQuote: 'Rudra: "Anshul bhai bolte h to tgda hi bolte h"',
    replies: [
      { speaker: 'anshul', text: 'Wednesday' },
      { speaker: 'rabia', text: 'nassiruddin ki wednesday dekhna — bohot sahi movie hai' },
      { speaker: 'rudra', text: 'Anshul bhai bolte h to tgda hi bolte h' },
    ],
  },
  {
    id: 'znmd',
    title: 'Zindagi Na Milegi Dobara',
    genreId: 'bollywood-cult',
    speakers: ['rabia', 'anshul'],
    quickQuote: 'Rabia: "100 bar dekhi hai fir bhi" · Anshul quotes poetry',
    replies: [
      { speaker: 'rabia', text: 'i can still watch ZNMD 100 bar dekhi hai fir bhi' },
      { speaker: 'anshul', text: 'Jo Lehron Se Aage Nazar Dekh Paati' },
      { speaker: 'rabia', text: 'toh zinda ho tum' },
    ],
  },
  {
    id: 'baby',
    title: 'Baby',
    genreId: 'bollywood-cult',
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rudra: "Nepal m jake gaand maarta h sabhi ki"',
    replies: [
      { speaker: 'rabia', text: 'baby dekhi hai??' },
      { speaker: 'rudra', text: 'Nepal m jake gaand maarta h sabhi ki — Mst h' },
    ],
  },
  {
    id: 'raazi',
    title: 'Raazi',
    genreId: 'bollywood-cult',
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rudra: "Last m bhi pyaar se maarti h"',
    replies: [
      { speaker: 'rabia', text: 'bohot pyaari hai chemistry usme' },
      { speaker: 'rudra', text: 'Last m bhi pyaar se maarti h' },
    ],
  },
  {
    id: 'delhi-belly',
    title: 'Delhi Belly',
    genreId: 'bollywood-cult',
    speakers: ['vinay'],
    quickQuote: 'Vinay bursts in at 2:22 AM: "Bhag dkbose dkbose bosedk bhaag"',
    replies: [{ speaker: 'vinay', text: 'Delhi belly — Bhag dkbose dkbose bosedk bhaag' }],
  },
  {
    id: 'gangs-wasseypur',
    title: 'Gangs of Wasseypur',
    genreId: 'bollywood-cult',
    speakers: ['rudra', 'anshul'],
    quickQuote: 'Rudra: "Rajkumar rao ki best" · Anshul: "cast 🫡"',
    replies: [
      { speaker: 'rudra', text: 'Rajkumar rao ki best to gangs of wassepur h' },
      { speaker: 'anshul', text: 'Gangs of wasseypur ki cast 🫡' },
    ],
  },
  {
    id: 'andhadhun',
    title: 'Andhadhun',
    genreId: 'bollywood-cult',
    speakers: ['rabia', 'anshul'],
    quickQuote: 'Anshul: "Ayushman Khurana acchi awaaz"',
    replies: [
      { speaker: 'rabia', text: 'andha dhun' },
      { speaker: 'anshul', text: 'Ayushman Khurana acchi awaaz' },
    ],
  },
  {
    id: 'gulaal',
    title: 'Gulaal',
    genreId: 'bollywood-cult',
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rudra: "Gulaal ti gulaal hi h"',
    replies: [
      { speaker: 'rabia', text: 'gulaal mast hai' },
      { speaker: 'rudra', text: 'Gulaal ti gulaal hi h' },
    ],
  },
  {
    id: 'karthik-calling-karthik',
    title: 'Karthik Calling Karthik',
    genreId: 'bollywood-cult',
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rudra: "Mst h — Traumatised"',
    replies: [
      { speaker: 'rabia', text: 'karthik calling K toh thik tha' },
      { speaker: 'rudra', text: 'Mst h — Traumatised' },
    ],
  },

  // --- RUDRA HATES IT ---
  {
    id: 'dil-dhadakne-do',
    title: 'Dil Dhadakne Do',
    genreId: 'rudra-hates',
    vetoedBy: ['rudra'],
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rudra: "Chhhiiiiiiui bakwaas 🤮"',
    replies: [
      { speaker: 'rabia', text: 'dil dhadakne do?' },
      { speaker: 'rudra', text: 'Chhhiiiiiiui bakwaas 🤮' },
    ],
  },
  {
    id: 'bhansali-trio',
    title: 'Padmaavat / Bajirao / Ram-Leela',
    genreId: 'rudra-hates',
    vetoedBy: ['rudra'],
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rudra: "Awwwww chiiii 🤢 Dono hi bekaar, Even raam leela"',
    replies: [
      { speaker: 'rabia', text: 'padmaavat?? bajirao mastsni' },
      { speaker: 'rudra', text: 'Awwwww chiiii 🤢 Dono hi bekaar — Even raam leela bekaar thi' },
      { speaker: 'rabia', text: 'abeeee 🤧' },
    ],
  },
  {
    id: 'vivah',
    title: 'Vivah',
    genreId: 'rudra-hates',
    vetoedBy: ['rudra', 'rabia'],
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rabia: "bhak, jal jaati hai" · Rudra: "Misogynist h"',
    replies: [
      { speaker: 'rudra', text: 'Shahid ki best movie to mere liye vivah h' },
      { speaker: 'rabia', text: 'bhak — jisme wo jal jaati hai?? dulhan' },
      { speaker: 'rudra', text: 'Misogynist h' },
    ],
  },
  {
    id: 'kerala-kashmir',
    title: 'Kerala Story / Kashmir Files',
    genreId: 'rudra-hates',
    vetoedBy: ['rudra'],
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rudra: "Inko mere saamne prakat mt kijiye"',
    replies: [
      { speaker: 'rabia', text: 'kerala story dekhi hai?? kashmir files? 🤣🤣' },
      { speaker: 'rudra', text: 'Inko mere saamne prakat mt kijiye' },
    ],
  },
  {
    id: 'mirzapur',
    title: 'Mirzapur',
    genreId: 'rudra-hates',
    vetoedBy: ['rudra', 'rabia'],
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rabia: "kitna kheech rhe" · Rudra: "nhi aayi achchi"',
    replies: [
      { speaker: 'rudra', text: 'Nhii mujhe mirzapur hi achchi nhi lgi' },
      { speaker: 'rabia', text: 'bc kitna kheech rhe — szn 1 best tha comparatively' },
    ],
  },
  {
    id: 'bridgerton',
    title: 'Bridgerton',
    genreId: 'rudra-hates',
    vetoedBy: ['rudra'],
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rudra: "Bekaar 1 season hi dekha bs"',
    replies: [
      { speaker: 'rabia', text: 'bridgerton??' },
      { speaker: 'rudra', text: 'Bekaar 1 season hi dekha bs' },
    ],
  },

  // --- BINGE SHOWS & SITCOMS ---
  {
    id: 'breaking-bad',
    title: 'Breaking Bad',
    genreId: 'binge-shows',
    speakers: ['rabia', 'rudra', 'anshul'],
    quickQuote: 'Rabia: "walter kya manipulative hai" · Fav: Jesse vs. Mike',
    replies: [
      { speaker: 'rabia', text: 'walter ki character bc kya manipulative hai — my fav is jesse pinkman' },
      { speaker: 'rudra', text: 'Mera mike — jab walter marta h use' },
      { speaker: 'anshul', text: 'Complexities isss character kiii — Infact saaare' },
    ],
  },
  {
    id: 'better-call-saul',
    title: 'Better Call Saul',
    genreId: 'binge-shows',
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rudra: "greatest ending — Even accepting better than got"',
    replies: [
      { speaker: 'rudra', text: 'Mera fav character tha nacho — bcs ka last episode greatest ending' },
      { speaker: 'rabia', text: 'yess' },
    ],
  },
  {
    id: 'game-of-thrones',
    title: 'Game of Thrones',
    genreId: 'binge-shows',
    speakers: ['rudra', 'anshul'],
    quickQuote: 'Anshul: "(Loved got)" · Rudra’s top 3 most engaging',
    replies: [
      { speaker: 'rudra', text: 'most engaging 3 shows: Got, Stranger things, Tvd' },
      { speaker: 'anshul', text: '(Loved got)' },
    ],
  },
  {
    id: 'tvd-originals',
    title: 'Vampire Diaries & The Originals',
    genreId: 'binge-shows',
    speakers: ['rudra', 'rabia', 'anshul'],
    quickQuote: 'Rudra: "Klaus kaa aaj bhi wallpaper saved h" · Anshul: "What’s tvd?"',
    replies: [
      { speaker: 'anshul', text: "What's tvd?" },
      { speaker: 'rabia', text: 'team damon 🫢' },
      { speaker: 'rudra', text: 'Mera to team klaus — aaj bhi wallpaper saved h, Always and forever' },
    ],
  },
  {
    id: 'pataal-lok',
    title: 'Pataal Lok',
    genreId: 'binge-shows',
    speakers: ['rabia', 'rudra', 'anshul'],
    quickQuote: 'Rabia: "all time fav" · Rudra: "Hatoda singh best villain"',
    replies: [
      { speaker: 'rabia', text: 'fav all time fav — you should watch sacred games and pataal lok' },
      { speaker: 'rudra', text: 'Better then mirzapur — Hatoda singh best villain in indian tv history' },
    ],
  },
  {
    id: 'sacred-games',
    title: 'Sacred Games',
    genreId: 'binge-shows',
    speakers: ['rabia', 'rudra', 'anshul'],
    quickQuote: 'Rabia: "mind fuck tha" · Rudra: "Last m bore kr diya"',
    replies: [
      { speaker: 'rabia', text: 'sacred games dekho anshul 🙏🏼' },
      { speaker: 'anshul', text: 'Yes yes on my watchlist' },
      { speaker: 'rudra', text: 'bs guruji ka role shi tha — Last m bore kr diya tha' },
    ],
  },
  {
    id: 'asur',
    title: 'Asur',
    genreId: 'binge-shows',
    vetoedBy: ['rabia'],
    speakers: ['rudra', 'rabia', 'anshul'],
    quickQuote: 'Rudra: "Indian dark h wo" · Rabia: "har doosra suggest kr deta"',
    replies: [
      { speaker: 'rudra', text: 'Asur jyada better thi — Indian dark h wo' },
      { speaker: 'rabia', text: 'har doosra chalta firta suggest ker deta hai asur 🥹' },
      { speaker: 'anshul', text: 'Bhaiiii really?' },
    ],
  },
  {
    id: 'the-office',
    title: 'The Office',
    genreId: 'binge-shows',
    speakers: ['rabia', 'rudra'],
    quickQuote: 'Rudra: "Khaate peete dekhta tha — Mikel hi michael h"',
    replies: [
      { speaker: 'rabia', text: 'the office hi hai abhi tk' },
      { speaker: 'rudra', text: 'Khaate peete dekhta tha — Mikel hi michael h' },
    ],
  },
  {
    id: 'modern-family',
    title: 'Modern Family',
    genreId: 'binge-shows',
    speakers: ['rabia'],
    quickQuote: 'Rabia: "wo jisme do dads gay hote hai, gloria thi... moderm family"',
    replies: [
      { speaker: 'rabia', text: 'wo bhi jisme do dads gay hote hai — gloria thi ek character' },
      { speaker: 'rabia', text: 'ohhhh moderm family---- yaad aagya' },
    ],
  },
  {
    id: 'himym-b99',
    title: 'HIMYM & Brooklyn 99',
    genreId: 'binge-shows',
    speakers: ['rudra', 'rabia'],
    quickQuote: 'Rudra: "Mera fav to himym" · Rabia: "B99 gem hai"',
    replies: [
      { speaker: 'rudra', text: 'Mera fav to himym — Brooklyn 99' },
      { speaker: 'rabia', text: 'gem hai wo toh — nypd' },
    ],
  },
  {
    id: '40-year-old-virgin',
    title: 'The 40-Year-Old Virgin',
    genreId: 'binge-shows',
    speakers: ['vinay', 'rabia'],
    quickQuote: 'Vinay during crime show talk: "40 year old virgin dekh lo"',
    replies: [
      { speaker: 'vinay', text: '40 year old virgin dekh lo' },
      { speaker: 'rabia', text: 'kiska steve carell ka haina shyd' },
    ],
  },
];

export const MOVIE_EDGES: MovieEdge[] = [
  { source: 'fault-in-our-stars', target: 'five-feet-apart', reason: 'Mixed up which one had ice skating' },
  { source: 'dark', target: 'asur', reason: 'Rudra: "Asur is Indian Dark"' },
  { source: 'dune', target: 'dark', reason: 'Both treated like UPSC prep' },
  { source: 'breaking-bad', target: 'better-call-saul', reason: 'BCS ending > GoT' },
  { source: 'better-call-saul', target: 'game-of-thrones', reason: 'Ending comparison' },
  { source: 'pataal-lok', target: 'mirzapur', reason: 'Hatoda Singh > Mirzapur' },
  { source: 'pataal-lok', target: 'sacred-games', reason: 'Rabia’s starter pack for Anshul' },
  { source: 'tumbbad', target: 'paan-singh-tomar', reason: 'Regional gems (Maharashtra = South India)' },
  { source: '120-bahadur', target: 'paan-singh-tomar', reason: 'Chambal border dispute' },
  { source: 'dev-d', target: 'udaan', reason: 'Trauma vs. Colors TV serial mix-up' },
  { source: 'dev-d', target: 'gulaal', reason: 'Kashyap 2:35 AM spiral' },
  { source: 'paan-singh-tomar', target: 'lunchbox', reason: 'Irrfan Khan worship' },
  { source: 'lunchbox', target: 'karwaan', reason: 'Irrfan Khan worship' },
  { source: 'dil-dhadakne-do', target: 'bhansali-trio', reason: 'Rudra’s 🤮 veto streak' },
  { source: 'bhansali-trio', target: 'om-shanti-om', reason: 'Deepika: Veto vs. "Jannat"' },
  { source: 'the-office', target: '40-year-old-virgin', reason: 'Steve Carell 2:13 AM cameo' },
  { source: 'shahid-mixup', target: 'vivah', reason: 'Shahid Kapoor confusion' },
];
