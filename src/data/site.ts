export const site = {
  name: "Jason Amadi",
  role: "Software Engineer",
  location: "Lagos, Nigeria",
  email: "jasowills01@gmail.com",
  url: "https://amadi-jason.vercel.app/",
  githubUrl: "https://github.com/jasowills",
  // Confirmed with Jason during the review pass. marklite.com answers 200
  // with no redirect. The intro picks markliteUrl up automatically and
  // Elsewhere renders the LinkedIn link.
  linkedinUrl: "https://www.linkedin.com/in/jason-amadi/",
  markliteUrl: "https://marklite.com",
} as const;

export type Site = typeof site;

// Every public contact link is live: email, GitHub, LinkedIn, and
// marklite.com in the intro. The canonical
// deployment is https://amadi-jason.vercel.app; the legacy host
// amadijason.com redirects there, and so does a browser's first visit on
// any other host (see index.html and src/lib/legacyRedirect.ts; that
// scope was reviewed and kept as is).
