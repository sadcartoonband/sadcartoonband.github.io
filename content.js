/* ============================================================
   SAD CARTOON: EDIT THIS FILE TO CHANGE WORDS, LINKS AND SHOWS
   Keep the quote marks and commas exactly where they are.
   ============================================================ */
window.SITE = {

  // ---- LINKS (the row of logos, in this order) ----
  // "icon" is the name of a file in the icons folder.
  links: [
    { name: "Spotify",     icon: "spotify",    url: "https://open.spotify.com/artist/0tSTJKNldJPrkMYF5lU8pH" },
    { name: "Apple Music", icon: "applemusic", url: "https://music.apple.com/artist/1769545675" },
    { name: "Tidal",       icon: "tidal",      url: "https://tidal.com/artist/50584720" },
    { name: "Bandcamp",    icon: "bandcamp",   url: "https://sadcartoon.bandcamp.com" },
    { name: "YouTube",     icon: "youtube",    url: "https://www.youtube.com/@sadcartoonx" },
    { name: "Instagram",   icon: "instagram",  url: "https://instagram.com/sadcartoonx" },
    { name: "TikTok",      icon: "tiktok",     url: "https://tiktok.com/@xsadcartoonx" },
  ],

  // ---- COUNTDOWN (under the band name) ----
  // Date and time in New York. "-05:00" means New York winter time; use "-04:00" from mid-March to early November.
  // To remove the countdown, set the date to "".
  countdown: {
    date: "2027-01-08T00:00:00-05:00",
    after: "Listen here",    // shown once it reaches zero; tapping it opens the list below
  },

  // ---- LISTEN HERE (opens when someone taps "Listen here") ----
  // Until the song's own links exist, these go to the band's page on each service.
  // On release day, replace each url with the link to the song.
  // A service with an empty url ("") stays hidden.
  // To see it before then, add ?out to the address: sadcartoon.band/?out
  listen: {
    question: "Where do you listen?",
    services: [
      { name: "Spotify",       icon: "spotify",      url: "https://open.spotify.com/artist/0tSTJKNldJPrkMYF5lU8pH" },
      { name: "Apple Music",   icon: "applemusic",   url: "https://music.apple.com/artist/1769545675" },
      { name: "Tidal",         icon: "tidal",        url: "https://tidal.com/artist/50584720" },
      { name: "YouTube Music", icon: "youtubemusic", url: "https://music.youtube.com/channel/UCLL547LXAXX0fnssu4AMphA" },
      { name: "Amazon Music",  icon: "amazonmusic",  url: "" },
      { name: "Pandora",       icon: "pandora",      url: "https://www.pandora.com/artist/sad-cartoon/AR47mg47xVdc9qV" },
      { name: "Deezer",        icon: "deezer",       url: "https://www.deezer.com/artist/282966621" },
    ],
  },

  // ---- PRE-SAVE (under the countdown) ----
  // Disappears by itself when the countdown reaches zero.
  // To remove it sooner, set the url to "".
  presave: {
    text: "Pre-save",
    url: "https://distrokid.com/hyperfollow/sadcartoon/so-why-did-i-do-it",
  },

  // ---- EARLY LISTEN (until the song is emailed to the list) ----
  // Until this New York date and time, the first screen shows arrowText above the arrow,
  // and the pre-save link sits under the email box. After it, everything goes back by itself.
  // To turn this off sooner, set until to "".
  early: {
    until: "2027-01-06T12:00:00-05:00",
    arrowText: "Can't wait?",
    signupText: "Hear it two days early",
    presaveText: "Pre-save for January 8",
  },

  // ---- SHOWS ----
  // Leave empty and the whole section disappears.
  // To add one, put a line like this between the [ and ]:
  //   { date: "DATE", city: "CITY", venue: "VENUE", tickets: "https://..." },
  shows: [
  ],

  // ---- EMAIL SIGNUP ----
  signupText: "Hear it first",
  signupAfter: "Join our list",   // replaces the line above once the countdown reaches zero
  signupThanks: "Thanks. Check your email, and your spam folder.",
  kitFormId: "10367459",   // the number of the "Hear it first" form in Kit

  // ---- BOOKING ----
  bookingEmail: "booking@sadcartoon.band",
};
