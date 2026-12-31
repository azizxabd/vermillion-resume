/*
  THIS IS THE ONLY FILE YOU NEED TO EDIT.

  Change the text between the quotes, save, and refresh index.html.
  - Keep the quotes, and keep the comma at the end of each line.
  - To use a double quote inside text, write \"
  - Delete any line you don't need. Everything except `name` is optional.
  - In longer text, **two stars** make bold and [words](https://...) make a link.

  Every option is explained in docs/CUSTOMIZING.md
*/
window.RESUME = {

  settings: {
    theme: "vermillion",         // vermillion, cobalt, forest, plum, marigold, graphite
    colors: {},                  // your own colours, for example { accent: "#0B6E99" }
    headingFont: "",             // any Google Fonts name, for example "Fraunces". Empty = Stoke
    bodyFont: "",                // any Google Fonts name, for example "Source Sans 3". Empty = Habibi
    pdfButton: "Download PDF",   // the button's text. "" hides the button
    pdfFile: "",                 // "" = the button opens the print window. Or a file: "resume.pdf"
    paperSize: "letter",         // letter or A4
    visualsInPdf: true,          // false = no pictures in the PDF, so it is shorter
    language: "en",              // language of your text: en, fr, de, es...
    documentName: "Resume",      // browser tab and PDF file name. "CV", for example
  },

  // ---------- Top of the page ----------
  name: "Robin Vale",
  photo: "",                     // for example "images/me.jpg". Empty = your initials
  intro: "Robotics engineer in Portland. I build machines that work next to people, and the checks that keep everyone safe while they do.",
  status: "Open to full-time roles, Summer 2027",
  email: "robin@example.com",
  phone: "",
  links: [
    { label: "GitHub", url: "https://github.com/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/" },
  ],

  // ---------- Sections, shown in this order ----------
  // A section has either `entries` (jobs, projects) or `cards` (education, skills).
  sections: [
    {
      title: "Experience",
      background: "paper",       // paper, tint or dark
      entries: [
        {
          date: "Mar 2026 to now",
          place: "Portland",
          title: "Northwind Robotics",
          subtitle: "Controls engineer, remote handling",
          text: "A hand controller that steers a robot arm from across the room. Every command passes through one safety layer before anything moves.",
          result: "Stops within 40 ms of a lost signal",
          current: true,         // red date and a thick line on top
          visual: {
            type: "illustration",
            name: "robot-arm",   // drawings live in js/illustrations.js
            panel: "accent",     // accent, dark or light
            alt: "A hand controller traces a curve and a robot arm traces the same curve",
          },
        },
        {
          date: "Sept 2025 to now",
          place: "Portland",
          title: "Harbor Rocketry Club",
          subtitle: "Avionics lead",
          text: "One shared data line for every sensor on the rocket, replacing a separate cable for each.",
          result: "Half the wiring, no lost packets in 6 flights",
          current: true,
          visual: {
            type: "nodes",
            line: "CAN bus",
            items: ["GPS", "Motion", "Pressure", "Radio"],
            panel: "dark",
          },
        },
        {
          date: "Jan to Aug 2025",
          place: "Boise",
          title: "Ridge Rover Team",
          subtitle: "Navigation engineer",
          text: "Mapping and route planning for a six-wheeled rover on loose, steep ground.",
          result: "First full course finish in the team's history",
          visual: {
            type: "image",
            src: "images/terrain.svg",
            alt: "Contour map with the rover's route from start to summit",
            position: "50% 50%", // which part stays visible when the picture is cropped
          },
        },
        {
          // No visual here, so the result moves to the right-hand column.
          date: "May to Aug 2024",
          place: "Remote",
          title: "Lumen Software",
          subtitle: "Software engineering intern",
          text: "A log viewer that points support staff to the likely cause of a failure.",
          result: "About 25% less time per ticket",
        },
        {
          date: "2022 to 2024",
          place: "Boise",
          title: "Fieldnote Labs",
          subtitle: "Research assistant",
          // `points` makes a bulleted list. You can use it instead of `text`, or as well.
          points: [
            "Built test rigs for low-cost soil sensors.",
            "Ran two seasons of field trials with 14 farms.",
          ],
          result: "Co-author on one paper",
        },
      ],
    },

    {
      title: "Selected projects",
      background: "tint",
      entries: [
        {
          date: "Apr 2026",
          title: "Camera-only positioning",
          subtitle: "Stereo cameras, no GPS",
          text: "Tracks a vehicle from video alone. Accurate on roads, and honest about where it fails.",
          result: "2.4 m of drift over 3 km",
          visual: {
            type: "bars",
            panel: "dark",
            items: [
              { label: "City roads", note: "3,000 m", value: "2.4 m off", percent: 0.08, highlight: true },
              { label: "Open field", note: "200 m", value: "24 m off", percent: 12 },
            ],
            fillFrom: "right",   // left or right
            caption: "Bar is distance driven, colour is error, to scale",
          },
        },
        {
          date: "Dec 2025",
          title: "Steady lander",
          subtitle: "Reinforcement learning",
          text: "A controller that chooses between two small networks. A single large one scores higher on average, but far less reliably.",
          result: "4 times steadier landings",
          visual: {
            type: "curves",
            panel: "light",
            axis: [0, 100, 200, 300, 400],
            items: [
              { label: "Two small networks, ±15", average: 170, spread: 15, highlight: true },
              { label: "One large network, ±60", average: 220, spread: 60 },
            ],
            alt: "Two small networks average 170 with a spread of 15; one large network averages 220 with a spread of 60",
          },
        },
        {
          date: "Oct 2025",
          title: "Pocket weather station",
          subtitle: "Solar powered, open hardware",
          text: "Plans and code are free to use on [GitHub](https://github.com/).",
          result: "11 months on one battery",
        },
      ],
    },

    {
      title: "Education and tools",
      background: "dark",
      cards: [
        { title: "MS Robotics, Cascade University", text: "Expected June 2027" },
        { title: "BS Mechanical Engineering, Boise", text: "2024. Graduated with honors" },
        { title: "Languages", text: "English, Spanish, some Norwegian" },
        { title: "Robotics", text: "ROS 2, sensor fusion, motion planning, Gazebo" },
        { title: "Software", text: "Python, C++, Linux, OpenCV, PyTorch" },
        { title: "Hardware", text: "STM32, CAN bus, PCB design, SolidWorks" },
      ],
    },
  ],
};
