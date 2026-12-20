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
  date: "2027-04-28T09:21:00+05:30",
  dateText: "Wednesday · 28 April 2027",
  muhurthamText: "Sumuhurtham at 9:21 AM",
  city: "Aila",
  hashtag: "#ChaithraWedsAditya",

  invitationText:
    "With the blessings of our elders and loved ones, we're tying the knot! We would be truly overjoyed to have you with us to celebrate, laugh, and make unforgettable memories as we begin our forever together.",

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
  ],

  // Ceremonies. icon: haldi | mehendi | sangeet | wedding | reception
  events: [
    {
      icon: "wedding", name: "Vivaha Muhurtham", sub: "The sacred wedding",
      start: "2027-04-28T09:21:00+05:30", end: "2027-04-28T12:21:00+05:30",
      venue: "Aila Durgaparameshwari Kalyana Mantapa", address: "Aila Durgaparameshwari Kalyana Mantapa",
      mapUrl: "https://share.google/PAYfWCjXALbUmkBkP",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3892.8509695684133!2d74.90963659678957!3d12.657774700000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba361eb739950c3%3A0x1e76603dd61306b5!2sAila%20Shree%20Durgaparameshwari%20Kalabhavana!5e0!3m2!1sen!2sin!4v1797744157068!5m2!1sen!2sin",
      dress: "Traditional silks", highlight: true,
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
    dateText: "ಬುಧವಾರ · 28 ಏಪ್ರಿಲ್ 2027",
    muhurthamText: "ಬೆಳಿಗ್ಗೆ 9:21ಕ್ಕೆ ಸುಮುಹೂರ್ತ",
    city: "ಐಲ",
    invitationText:
      "ಹಿರಿಯರ ಹಾಗೂ ಪ್ರೀತಿಪಾತ್ರರ ಆಶೀರ್ವಾದದೊಂದಿಗೆ ನಾವು ದಾಂಪತ್ಯ ಜೀವನಕ್ಕೆ ಕಾಲಿಡುತ್ತಿದ್ದೇವೆ! ನಮ್ಮ ಈ ಸಂಭ್ರಮದ ದಿನದಂದು ತಾವು ಆಗಮಿಸಿ, ನಗು, ಸಂತಸ ಹಾಗೂ ಶುಭ ಹಾರೈಕೆಗಳೊಂದಿಗೆ ನಮ್ಮ ಹೊಸ ಪಯಣವನ್ನು ಇನ್ನಷ್ಟು ವಿಶೇಷವಾಗಿಸಬೇಕೆಂದು ಪ್ರೀತಿಯಿಂದ ಆಹ್ವಾನಿಸುತ್ತಿದ್ದೇವೆ.",
    hosts: "ಶ್ರೀಮತಿ ಆಶಾಕಿರಣ ಮತ್ತು ಶ್ರೀ ನಂದಕಿಶೋರ್  ·  ಶ್ರೀಮತಿ ಮಾಲತಿ ಮತ್ತು ಶ್ರೀ ಗಿರೀಶ್ ಕೆ",
    gallery: [
      { caption: "ಎರಡು ಹೃದಯ, ಒಂದೇ ಬಡಿತ" },
      { caption: "ಆ ಪ್ರಶ್ನೆ" },
    ],
    events: [
      { name: "ವಿವಾಹ ಮುಹೂರ್ತ", sub: "ಪವಿತ್ರ ವಿವಾಹ", venue: "ಐಲ ದುರ್ಗಾಪರಮೇಶ್ವರಿ ಕಲ್ಯಾಣ ಮಂಟಪ", address: "ಐಲ ದುರ್ಗಾಪರಮೇಶ್ವರಿ ಕಲ್ಯಾಣ ಮಂಟಪ", dress: "ಸಾಂಪ್ರದಾಯಿಕ ರೇಷ್ಮೆ ಉಡುಗೆ" },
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
