// The site's organizing categories, in one place. The site, the check script
// (scripts/check.js) and docs/site-structure.md all depend on this file.
// Add a new category here first, then follow the checklist in docs/site-structure.md.
window.ECO_TAXONOMY = {
  "disciplines": {
    "striking": {
      "name": "Striking",
      "blurb": "Kickboxing and Muay Thai for MMA: straight and looping punches, kicks, and how to evade, block and redirect them."
    },
    "grappling": {
      "name": "Grappling",
      "blurb": "Wrestling, judo and sambo for MMA: hand fighting, the clinch, takedowns and the cage."
    },
    "mma": {
      "name": "MMA transitions",
      "blurb": "Where the disciplines meet: strikes into shots, shots into the cage, the cage into get-ups."
    },
    "ground": {
      "name": "Ground fighting",
      "blurb": "Both sides of the ground game in MMA. On top, stay balanced and in control with a hand free to strike. Underneath, off-balance, tie up, sweep and get up."
    },
    "bjj": {
      "name": "BJJ",
      "blurb": "For pure submission grappling, train with Slime Mold Grappling's games."
    }
  },
  "order": [
    "striking",
    "grappling",
    "mma",
    "ground",
    "bjj"
  ],
  "core": {
    "straight": "Straight strikes",
    "looping": "Looping strikes",
    "kicks": "Kicks",
    "knees": "Knees",
    "elbows": "Elbows",
    "evade": "Evading",
    "block": "Blocking",
    "redirect": "Redirecting",
    "clinch": "Clinch",
    "takedowns": "Takedowns",
    "ground control": "Ground control"
  },
  "levels": {
    "foundation": "Foundation",
    "intermediate": "Intermediate",
    "advanced": "Advanced"
  },
  "weapons": [
    "punches",
    "kicks",
    "knees",
    "elbows",
    "clinch",
    "takedowns",
    "ground control",
    "ground strikes"
  ]
};

// Lesson tracks, in the order they're shown. Lessons in data/lessons.js name one with `track`.
window.ECO_TRACKS = [
  {
    "id": "fundamentals",
    "name": "Fundamentals",
    "blurb": "Start here. Six lessons that cover every phase of the fight once: punches, kicks and defense, the clinch, takedowns, the ground, and how they join up. Every game is a foundation game, and none of them needs knees or elbows. Each lesson says which Fight craft lessons it leads into."
  },
  {
    "id": "fightcraft",
    "name": "Fight craft",
    "blurb": "For players who have the fundamentals. These lessons put the phases under pressure: angles, feints, the cage, strikes with takedowns, and choosing where the fight happens. Each one lists the Fundamentals lessons to play first."
  }
];
