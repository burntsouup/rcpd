module.exports = {
  name: "No Burp",
  shortTitle: "No Burp",
  title: "RCPD / No-Burp Syndrome — Information & Resources",
  description:
    "Plain-language information about RCPD (Retrograde Cricopharyngeal Dysfunction), the inability to burp: what it is, a symptom self-check, the research, and a directory of doctors who treat it.",
  url: "https://noburp.info",
  lang: "en",
  locale: "en_US",
  author: "Kyle Czernuszka",
  email: "support@noburp.info",
  reddit: "https://www.reddit.com/r/noburp/",
  // Optional donation page, shown as a quiet footer link. Empty = no link.
  supportUrl: "https://buymeacoffee.com/burntsoup",
  // Formspree receives directory feedback and emails it to the account's configured inbox.
  // formUrl is an on-site page; endpoint is public by design and contains no credential.
  directoryFeedback: {
    formUrl: "/directory-feedback.html",
    endpoint: "https://formspree.io/f/moewwreb",
  },
  themeColor: "#16323d",
  // Other ways people write the site's name; helps search engines connect them to this site.
  alternateNames: ["noburp", "noburp.info", "No Burp RCPD"],
  // IndexNow lets search engines like Bing hear about changed pages straight away. The key is
  // public by design: it is served at /<key>.txt to prove this site owns the notifications.
  indexNowKey: "74b51d8d1392baea7ad49115f88fc1b0",
  // Primary navigation. Old .html filenames are preserved so existing inbound links keep working.
  nav: [
    { text: "Home", url: "/" },
    { text: "Self-check", url: "/diagnosis.html" },
    { text: "Treatment", url: "/rcpd-treatment.html" },
    { text: "Research", url: "/research.html" },
    { text: "Find a doctor", url: "/find-a-doctor.html" },
    { text: "FAQ", url: "/faq.html" },
  ],
};
