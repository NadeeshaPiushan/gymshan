// Edit these details, then run:  node _src/build.js
module.exports = {
  name: 'Gymshan',
  url: 'https://gymshan.com', // no trailing slash
  description: 'Gymshan offers gymnastics classes for kids and adults, calisthenics and hybrid athlete training in Sri Lanka, plus events and performance gear.',
  phone: '+94 74 076 6572',
  whatsapp: '94740766572',

  // IMPORTANT FOR LOCAL SEO: fill in your real training location.
  // When streetAddress is filled, the site switches its structured data to a
  // local business listing (SportsActivityLocation) that Google can show in local results.
  address: {
    streetAddress: '',   // e.g. '12 Example Road'
    addressLocality: '', // e.g. 'Colombo 05'
    addressRegion: '',   // e.g. 'Western Province'
    postalCode: '',      // e.g. '00500'
  },
  geo: null, // e.g. { latitude: 6.8935, longitude: 79.8587 }

  // Add your real profiles, e.g. { name: 'Instagram', url: 'https://www.instagram.com/yourhandle' }
  social: [
    { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/gymshancom' },
    { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/gymshancom' },
    { name: 'TikTok', icon: 'tiktok', url: 'https://www.tiktok.com/@gymshan.com' },
    { name: 'X', icon: 'x', url: 'https://x.com/Gymshan' },
  ],

  // Google Analytics 4 Measurement ID (looks like 'G-XXXXXXXXXX'). Leave empty to turn tracking off.
  ga4Id: 'G-DKB9BSTXN8',

  updated: '2026-12-06', // last-modified date used in sitemap.xml for main pages
  version: '5',          // bump to force browsers to reload styles.css / script.js
};
