export const PAGINATION_SIZE = 10;

export const METADATA = {
  title: "Bruno Mendes",
  description: "The personal website of Bruno Mendes.",
};

export const ROUTES = {
  home: "Home",
  blog: "Blog",
  writing: "Writing",
  artifacts: "Artifacts",
  chess: "Chess",
  cv: "CV",
};

export const SOCIALS: Record<string, { icon: string; nav: boolean; url: string; label?: string }> = {
  GitHub: {
    icon: "mdi:github",
    nav: false,
    url: "https://github.com/bdmendes",
    label: "bdmendes",
  },
  LinkedIn: {
    icon: "mdi:linkedin",
    nav: false,
    url: "https://www.linkedin.com/in/bdmendes",
    label: "bdmendes",
  },
  Email: {
    icon: "mdi:email",
    nav: true,
    url: "mailto:bd_mendes@outlook.com",
  },
  "RSS Feed": {
    icon: "mdi:rss",
    nav: true,
    url: "/rss.xml",
  },
};
