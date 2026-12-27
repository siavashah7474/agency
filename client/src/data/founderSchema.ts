// Structured data about the founder, shared by the About page and his own page so search engines merge the two.
export const personSchema = {
  "@type": "Person",
  "@id": "https://webimot.com/about#founder",
  name: "Sia Ahmadi",
  url: "https://webimot.com/sia-ahmadi",
  image: "https://webimot.com/sia-ahmadi-1200.jpg",
  jobTitle: "Founder of Webimot, digitalization consultant",
  description: "Founder of Webimot in Amsterdam. Helps small and mid-size companies turn manual, scattered work into clear digital systems and use AI where it helps.",
  knowsAbout: ["Digitalization", "Business process mapping", "CRM systems", "Dashboards and reporting", "AI and automation", "Websites and SEO", "Google Ads and Meta Ads"],
  worksFor: { "@id": "https://webimot.com/#organization" },
  homeLocation: { "@type": "City", name: "Amsterdam" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Rotterdam Business School" },
    { "@type": "CollegeOrUniversity", name: "Azad University" },
  ],
  knowsLanguage: ["English", "Turkish", "Persian", "Kurdish", "Dutch"],
  sameAs: ["https://www.linkedin.com/in/sia-ahmadi/"],
};
