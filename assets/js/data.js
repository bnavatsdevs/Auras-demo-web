// All site content lives here. Replace placeholders with real, approved information.
// Leave a value empty ("" or null) until it is real: the site then says it is not available yet.
window.AURAS = {
  tracks: [
    { title: "Demo Loop 01", artist: "Placeholder audio", src: "assets/audio/demo-1.wav", type: "Single", links: {}, lyrics: null },
    { title: "Demo Loop 02", artist: "Placeholder audio", src: "assets/audio/demo-2.wav", type: "Single", links: {}, lyrics: null },
    { title: "Demo Loop 03", artist: "Placeholder audio", src: "assets/audio/demo-3.wav", type: "Album", links: {}, lyrics: null }
  ],
  // lyrics: ["line 1", "line 2"]  or, only with real timing data, [[seconds, "line"], ...]
  // links:  { Spotify: "https://...", YouTube: "https://..." }
  upcoming: { title: "", date: "", teaser: "" },   // date e.g. "2027-03-14T18:00:00+05:30"
  artists: [
    { name: "Artist Name", role: "Vocalist", bio: "Biography to be supplied.", photo: "", releases: [], links: {} },
    { name: "Artist Name", role: "Producer", bio: "Biography to be supplied.", photo: "", releases: [], links: {} },
    { name: "Artist Name", role: "Songwriter", bio: "Biography to be supplied.", photo: "", releases: [], links: {} }
  ],
  social: { Instagram: "", YouTube: "", Spotify: "", Threads: "", Facebook: "", WhatsApp: "" },
  contact: { email: "", whatsapp: "" },            // whatsapp: digits with country code
  formEndpoint: ""                                  // e.g. a Formspree URL or your own API
};
