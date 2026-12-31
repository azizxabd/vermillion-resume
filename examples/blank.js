/*
  A nearly empty resume. To start from this instead of the sample,
  copy everything here over the contents of resume.js.
*/
window.RESUME = {
  settings: {
    theme: "vermillion",
    paperSize: "letter",
  },

  name: "Your Name",
  photo: "",
  intro: "What you do, where you are, and what you are good at, in one or two sentences.",
  status: "Open to new roles",
  email: "you@example.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/your-name" },
  ],

  sections: [
    {
      title: "Experience",
      background: "paper",
      entries: [
        {
          date: "2025 to now",
          place: "City",
          title: "Company",
          subtitle: "Your role",
          text: "What you did, in one or two sentences.",
          result: "The most impressive result, with a number",
          current: true,
        },
        {
          date: "2023 to 2025",
          place: "City",
          title: "Company",
          subtitle: "Your role",
          text: "What you did, in one or two sentences.",
          result: "The result",
        },
      ],
    },
    {
      title: "Education and skills",
      background: "dark",
      cards: [
        { title: "Degree, School", text: "Year" },
        { title: "Skills", text: "One, two, three" },
        { title: "Languages", text: "One, two" },
      ],
    },
  ],
};
