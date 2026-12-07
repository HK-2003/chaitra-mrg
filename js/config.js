/* ------------------------------------------------------------------
   EDIT THIS FILE ONLY — every name, date, photo and venue lives here.
   Photos: drop files into assets/photos/ with the names below
   (or change the paths). Missing photos show an elegant placeholder.
   Music:  drop your song at assets/music/wedding-song.mp3
   (if it's missing, a soft tanpura + flute melody plays instead).
------------------------------------------------------------------- */
window.WEDDING = {
  bride: {
    name: "Chaithra",
    fullName: "Chaithrashree",
    parents: "Daughter of Smt. Ashakirana & Sri Nandakishor",
    photo: "assets/photos/bride.jpg",
  },
  groom: {
    name: "Aditya",
    fullName: "Aditya",
    parents: "Son of Smt. Malathi & Sri Girish K",
    photo: "assets/photos/groom.jpg",
  },

  // Cover page
  tagline: "Two souls, one sacred fire — seven vows, a lifetime together.",
  coverPhoto: "assets/photos/couple-cover.jpg",
  coverPos: "50% 26%",

  // Main muhurtham (used by the countdown) — keep the +05:30 for IST
  date: "2027-02-14T10:30:00+05:30",
  dateText: "Sunday · 14 February 2027",
  muhurthamText: "Sumuhurtham at 10:30 AM",
  city: "Bengaluru",
  hashtag: "#ChaithraWedsAditya",

  invitationText:
    "With the divine blessings of our Kuladevaru and Sri Parthasarathi, and the love of our elders, we joyfully invite you and your family to grace the auspicious wedding of our children and bless the couple as they begin their journey together.",

  hosts: "Smt. Ashakirana & Sri Nandakishor  ·  Smt. Malathi & Sri Girish K",


  // Hero background — cinematic slideshow of your photos (slow zoom + cross-fade).
  // wide = desktop/landscape screens, tall = phones. pos = focal point.
  heroSlides: [
    { wide: "assets/photos/bg-finale-wide.jpg", tall: "assets/photos/couple-cover.jpg", posWide: "50% 22%", posTall: "50% 22%" },
    { wide: "assets/photos/film/6288.jpg", tall: "assets/photos/film/6571.jpg", posWide: "50% 30%", posTall: "50% 25%" },
    { wide: "assets/photos/bg-proposal-wide.jpg", tall: "assets/photos/film/6586.jpg", posWide: "50% 35%", posTall: "50% 25%" },
    { wide: "assets/photos/bg-rings-wide.jpg", tall: "assets/photos/film/6591.jpg", posWide: "50% 35%", posTall: "50% 22%" },
  ],

  // Photo backgrounds behind the content sections (soft ivory veil keeps text readable)
  sectionBackgrounds: {
    blessing: { wide: "assets/photos/film/6161.jpg", tall: "assets/photos/film/6161.jpg", posWide: "50% 50%", posTall: "50% 50%" },
    couple: { wide: "assets/photos/film/6636.jpg", tall: "assets/photos/film/6636.jpg", posWide: "50% 30%", posTall: "50% 30%" },
    story: { wide: "assets/photos/couple-1.jpg", tall: "assets/photos/couple-1.jpg", posWide: "50% 30%", posTall: "50% 30%" },
    events: { wide: "assets/photos/couple-4.jpg", tall: "assets/photos/couple-4.jpg", posWide: "50% 45%", posTall: "45% 45%" },
    venue: { wide: "assets/photos/couple-5.jpg", tall: "assets/photos/couple-5.jpg", posWide: "50% 30%", posTall: "50% 30%" },
  },

  // Gallery — pos = focal point (CSS object-position)
  gallery: [
    { src: "assets/photos/film/6586.jpg", caption: "Two hearts, one heartbeat", pos: "50% 28%" },
    { src: "assets/photos/couple-2.jpg", caption: "The question", pos: "50% 45%" },
    { src: "assets/photos/film/6657.jpg", caption: "Pure joy", pos: "50% 30%" },
    { src: "assets/photos/film/6759.jpg", caption: "Hide & seek", pos: "50% 35%" },
    { src: "assets/photos/film/6597.jpg", caption: "Only you", pos: "50% 25%" },
  ],

  // Ceremonies. icon: haldi | mehendi | sangeet | wedding | reception
  events: [
    {
      icon: "wedding", name: "Vivaha Muhurtham", sub: "The sacred wedding",
      start: "2027-02-14T10:30:00+05:30", end: "2027-02-14T13:30:00+05:30",
      venue: "Sri Kalyana Mantapa", address: "Sri Kalyana Mantapa, Basavanagudi, Bengaluru",
      dress: "Traditional silks", highlight: true,
    },
    {
      icon: "reception", name: "Reception", sub: "Dinner & celebration",
      start: "2027-02-14T19:00:00+05:30", end: "2027-02-14T22:30:00+05:30",
      venue: "The Leela Palace — Grand Ballroom", address: "The Leela Palace, Old Airport Rd, Bengaluru",
      dress: "Black tie / festive",
    },
  ],

  // Full-screen photo backgrounds. "wide" = desktop/landscape, "tall" = phones/portrait
  interludes: [
    {
      wide: "assets/photos/film/6288.jpg", tall: "assets/photos/film/6591.jpg",
      posWide: "50% 35%", posTall: "50% 25%",
      eyebrow: "The beginning of forever",
      quote: "Of all the paths in this world, every one of mine leads to you.",
    },
    {
      wide: "assets/photos/bg-rings-wide.jpg", tall: "assets/photos/film/6571.jpg",
      posWide: "50% 45%", posTall: "50% 30%",
      eyebrow: "Saptapadi",
      quote: "Seven steps around the sacred fire, seven vows — one lifetime together.",
    },
  ],
  finale: {
    wide: "assets/photos/bg-finale-wide.jpg", tall: "assets/photos/bg-finale-tall.jpg",
    posWide: "50% 20%", posTall: "50% 22%",
  },

  families: "With love & blessings — Smt. Ashakirana, Sri Nandakishor & family",

  // Last section — compliments from the bride's family (group photo)
  family: {
    photo: "assets/photos/family-bride.jpg",
    pos: "50% 45%",
    eyebrow: "With best compliments from",
    title: "Smt. Ashakirana & Sri Nandakishor",
    sub: "and family · the bride's side",
    note: "Our hearts are full — we look forward to welcoming you and your family.",
  },

  music: "assets/music/wedding-song.mp3",
  ganeshaImage: "", // optional: path to your own Ganesha PNG/SVG; empty = built-in emblem

  /* ------------------------------------------------------------------
     KANNADA — shown when a guest picks "ಕನ್ನಡ" on the cover.
     Same shape as above; anything left out falls back to English.
     (Addresses for maps/calendar always use the English ones above.)
  ------------------------------------------------------------------- */
  kn: {
    bride: {
      name: "ಚೈತ್ರ",
      fullName: "ಚೈತ್ರಶ್ರೀ",
      parents: "ಶ್ರೀಮತಿ ಆಶಾಕಿರಣ ಮತ್ತು ಶ್ರೀ ನಂದಕಿಶೋರ್ ಅವರ ಸುಪುತ್ರಿ",
    },
    groom: {
      name: "ಆದಿತ್ಯ",
      fullName: "ಆದಿತ್ಯ",
      parents: "ಶ್ರೀಮತಿ ಮಾಲತಿ ಮತ್ತು ಶ್ರೀ ಗಿರೀಶ್ ಕೆ ಅವರ ಸುಪುತ್ರ",
    },
    tagline: "ಎರಡು ಜೀವ, ಒಂದೇ ಪವಿತ್ರ ಅಗ್ನಿ — ಸಪ್ತಪದಿಯ ಏಳು ಹೆಜ್ಜೆ, ಬಾಳಿನುದ್ದಕ್ಕೂ ಜೊತೆಯಾಗಿ.",
    dateText: "ಭಾನುವಾರ · 14 ಫೆಬ್ರವರಿ 2027",
    muhurthamText: "ಬೆಳಿಗ್ಗೆ 10:30ಕ್ಕೆ ಸುಮುಹೂರ್ತ",
    city: "ಬೆಂಗಳೂರು",
    invitationText:
      "ಕುಲದೇವರ ಹಾಗೂ ಶ್ರೀ ಪಾರ್ಥಸಾರಥಿಯ ದಿವ್ಯ ಅನುಗ್ರಹ ಮತ್ತು ಹಿರಿಯರ ಶುಭಾಶೀರ್ವಾದಗಳೊಂದಿಗೆ, ನಮ್ಮ ಮಕ್ಕಳ ಶುಭ ವಿವಾಹಕ್ಕೆ ತಾವು ಸಕುಟುಂಬ ಸಮೇತರಾಗಿ ಆಗಮಿಸಿ, ನವದಂಪತಿಗಳನ್ನು ಹರಸಬೇಕೆಂದು ಪ್ರೀತಿಪೂರ್ವಕವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತೇವೆ.",
    hosts: "ಶ್ರೀಮತಿ ಆಶಾಕಿರಣ ಮತ್ತು ಶ್ರೀ ನಂದಕಿಶೋರ್  ·  ಶ್ರೀಮತಿ ಮಾಲತಿ ಮತ್ತು ಶ್ರೀ ಗಿರೀಶ್ ಕೆ",
    gallery: [
      { caption: "ಎರಡು ಹೃದಯ, ಒಂದೇ ಬಡಿತ" },
      { caption: "ಆ ಪ್ರಶ್ನೆ" },
      { caption: "ಅಪಾರ ಸಂತಸ" },
      { caption: "ಕಣ್ಣಾಮುಚ್ಚಾಲೆ" },
      { caption: "ನೀನೇ ಎಲ್ಲ" },
    ],
    events: [
      { name: "ವಿವಾಹ ಮುಹೂರ್ತ", sub: "ಪವಿತ್ರ ವಿವಾಹ", venue: "ಶ್ರೀ ಕಲ್ಯಾಣ ಮಂಟಪ", address: "ಶ್ರೀ ಕಲ್ಯಾಣ ಮಂಟಪ, ಬಸವನಗುಡಿ, ಬೆಂಗಳೂರು", dress: "ಸಾಂಪ್ರದಾಯಿಕ ರೇಷ್ಮೆ ಉಡುಗೆ" },
      { name: "ಆರತಕ್ಷತೆ", sub: "ಭೋಜನ ಮತ್ತು ಸಂಭ್ರಮ", venue: "ದಿ ಲೀಲಾ ಪ್ಯಾಲೇಸ್ — ಗ್ರ್ಯಾಂಡ್ ಬಾಲ್‌ರೂಮ್", address: "ದಿ ಲೀಲಾ ಪ್ಯಾಲೇಸ್, ಹಳೆ ವಿಮಾನ ನಿಲ್ದಾಣ ರಸ್ತೆ, ಬೆಂಗಳೂರು", dress: "ಔಪಚಾರಿಕ / ಹಬ್ಬದ ಉಡುಗೆ" },
    ],
    interludes: [
      { eyebrow: "ಅನಂತದ ಆರಂಭ", quote: "ಈ ಜಗತ್ತಿನ ಎಲ್ಲ ದಾರಿಗಳಲ್ಲಿ, ನನ್ನ ಪ್ರತಿ ಹೆಜ್ಜೆಯೂ ನಿನ್ನೆಡೆಗೇ ಸಾಗುತ್ತದೆ." },
      { eyebrow: "ಸಪ್ತಪದಿ", quote: "ಪವಿತ್ರ ಅಗ್ನಿಯ ಸುತ್ತ ಏಳು ಹೆಜ್ಜೆ, ಏಳು ವಚನ — ಒಂದೇ ಬಾಳು." },
    ],
    families: "ಪ್ರೀತಿ ಮತ್ತು ಆಶೀರ್ವಾದಗಳೊಂದಿಗೆ — ಶ್ರೀಮತಿ ಆಶಾಕಿರಣ, ಶ್ರೀ ನಂದಕಿಶೋರ್ ಮತ್ತು ಕುಟುಂಬ",
    family: {
      eyebrow: "ಆಗಮನಾಭಿಲಾಷಿಗಳು",
      title: "ಶ್ರೀಮತಿ ಆಶಾಕಿರಣ ಮತ್ತು ಶ್ರೀ ನಂದಕಿಶೋರ್",
      sub: "ಮತ್ತು ಕುಟುಂಬ · ವಧುವಿನ ಕಡೆಯವರು",
      note: "ತುಂಬು ಹೃದಯದಿಂದ ತಮ್ಮನ್ನು ಸಕುಟುಂಬ ಸ್ವಾಗತಿಸಲು ಕಾಯುತ್ತಿದ್ದೇವೆ.",
    },
  },
};
