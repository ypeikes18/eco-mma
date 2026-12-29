// Lesson plans: an ordered sequence of games plus a closing live round.
// track: an id from ECO_TRACKS in data/taxonomy.js. Fundamentals lessons carry `context` (why it matters) and `leadsTo` (lesson slugs).
// kneesElbows: 'requires' marks a lesson to skip if you don't train them.
// Fight craft lessons carry `after` (lesson slugs to play first). Lessons are listed in track order.
window.ECO_LESSONS = [
  {
    "slug": "straights-and-loops",
    "name": "Boxing",
    "discipline": "striking",
    "level": "foundation",
    "track": "fundamentals",
    "theme": "The two shapes every punch comes in, where each one scores, and how to make your partner miss.",
    "rounds": "Each game: 3 min, 1 min rest, 3 min with roles or weapons switched.",
    "games": [
      {
        "slug": "straights",
        "why": "Start linear. One weapon shape, one target."
      },
      {
        "slug": "loops",
        "why": "Same idea, rotational shape, different targets."
      },
      {
        "slug": "loops-vs-straights",
        "why": "Combine them. Now each player has a trade-off to manage."
      },
      {
        "slug": "cross-shoulder-tags",
        "why": "Each hand can only score on one shoulder, so the rear hand has to turn through, and set-ups pay double."
      },
      {
        "slug": "loosy-goosey",
        "why": "Take the guard away so the feet and body do all the defending. A light, playful way to finish."
      }
    ],
    "live": "6 min: open body-only boxing. Punches to the body and shoulders, no head contact.",
    "feedback": "When did you get scored on? Where was your guard? How did you make them miss with the hands down?",
    "context": "Every punch in the fight is a straight or a loop, and each one opens and closes different targets. Making your partner miss with your feet and body is the other half of it. Later lessons add kicks, feints, angles and takedowns on top. If the boxing isn't solid, those layers have nothing to sit on.",
    "leadsTo": [
      "angles-and-low-line",
      "read-and-hide"
    ]
  },
  {
    "slug": "kicks-and-defense",
    "name": "Kickboxing",
    "discipline": "striking",
    "level": "foundation",
    "track": "fundamentals",
    "theme": "Add the legs. Control range with kicks, then evade, block or redirect and return.",
    "rounds": "Each game: 3 min, 1 min rest, switch roles.",
    "games": [
      {
        "slug": "straights-and-teeps",
        "why": "Bridge from boxing: extend the straight line to the legs so range starts to look like MMA."
      },
      {
        "slug": "loops-and-round-kicks",
        "why": "Now the round kick joins the loops inside a live exchange."
      },
      {
        "slug": "evade-block-redirect",
        "why": "Defense against hands and feet. Mix evading, blocking and redirecting."
      },
      {
        "slug": "stop-sign",
        "why": "Defense that hits back: stop the walk-in with a teep or a straight before it reaches you."
      },
      {
        "slug": "kick-catch-return",
        "why": "Read the kick, deal with it, and fire back."
      }
    ],
    "live": "6 min: body-only kickboxing.",
    "feedback": "Which defense did you use most? Which one led to your counters?",
    "context": "Kicks are where MMA striking differs most from boxing, and every kick you throw can be caught. These games add the legs to your boxing and build the habit of defending and returning in one move, which the Fight craft lessons turn into angles, catches and takedowns.",
    "leadsTo": [
      "angles-and-low-line",
      "phase-control"
    ]
  },
  {
    "slug": "hands-and-ties",
    "name": "Hands, ties and the wall",
    "discipline": "grappling",
    "level": "foundation",
    "track": "fundamentals",
    "theme": "Before any clinch strike or takedown, someone wins the hands. Learn to win them, fight for the underhook, and get off the wall.",
    "rounds": "Each game: 3 min, 1 min rest, switch roles. Rotate partners so you feel different sizes.",
    "games": [
      {
        "slug": "hand-fight-tag",
        "why": "Win the hands before anything else."
      },
      {
        "slug": "underhook-wars",
        "why": "Turn hand fighting into position: the underhook against the overhook."
      },
      {
        "slug": "off-the-wall",
        "why": "Take the same fight to the wall. One player pins, the other escapes."
      }
    ],
    "live": "2 × 3 min: clinch wrestling, no strikes and no takedowns. Score by getting an underhook, turning your partner, or reaching the center from the wall.",
    "feedback": "Whose hands were inside when the tie happened? What got you off the wall?",
    "context": "Many MMA takedowns and nearly all clinch strikes start from a tie, and a lot of fights end up against the cage. This lesson is the base for Fight at the fence and for the clinch knees and elbows.",
    "leadsTo": [
      "fight-at-the-fence",
      "clinch-strikes"
    ]
  },
  {
    "slug": "shots-and-sprawls",
    "name": "Takedowns and staying up",
    "discipline": "grappling",
    "level": "foundation",
    "track": "fundamentals",
    "theme": "There are two ways in: shoot from range, or lock the body from a tie. Learn both, learn to stop both, and win what happens next.",
    "rounds": "Each game: 3 min, 1 min rest, switch roles. Mix wrestlers with non-wrestlers.",
    "games": [
      {
        "slug": "lock-it-up",
        "why": "Pick up where the last lesson ended, at the tie. Get to the body with the hips in. No finishes, so you can go hard on the entry."
      },
      {
        "slug": "easy-in-hard-out",
        "why": "Now the other way in: from range. Your partner's hands are out of the way until you connect, so you get lots of shots, then have to finish."
      },
      {
        "slug": "level-change-tag",
        "why": "Now the defender has hands from the start. Entries and sprawls with no finishes, so everyone can play at speed."
      },
      {
        "slug": "shot-clock",
        "why": "Add a follow-up. The defender has to keep defending after the first sprawl."
      },
      {
        "slug": "scramble-starts",
        "why": "Start in the messy positions shots and locks create. First to top or to the feet wins."
      }
    ],
    "live": "2 × 3 min: wrestling from the feet with controlled finishes. Score for a takedown, a bodylock with hips in, a sprawl that ends on top, or getting up and away.",
    "feedback": "When did you know the shot or the lock was coming? What did you see or feel first?",
    "context": "Many MMA takedowns don't come from a shot across open space. They come from the clinch and against the cage, and the bodylock is the main one. Knowing both ways in is what lets strikers stay standing, and lets wrestlers hide their entries later on.",
    "leadsTo": [
      "strikes-meet-takedowns",
      "sprawl-scramble-stand",
      "fight-at-the-fence"
    ]
  },
  {
    "slug": "balance-before-pound",
    "name": "Balance before you pound",
    "discipline": "ground",
    "level": "foundation",
    "track": "fundamentals",
    "theme": "Maintain control that would allow striking",
    "rounds": "Each game: two rounds of 3 min with 1 min rest, switching top and bottom between rounds. The games are continuous, so play through each point.",
    "games": [
      {
        "slug": "one-hand-free",
        "why": "Top keeps a hand free. Bottom off-balances or escapes."
      },
      {
        "slug": "posture-up",
        "why": "Zoom in on the closed guard. Before top can free a hand, they have to posture up."
      },
      {
        "slug": "wall-walk-race",
        "why": "Guard and half guard with a wall behind the bottom player. Here getting up is the main answer."
      }
    ],
    "live": "2 × 5 min: MMA grappling, no strikes, played continuously. Top players score by holding a hand free for 3 seconds. Bottom players score by off-balancing, tying up the free hand, sweeping or standing up.",
    "feedback": "Top: what kept you balanced? Bottom: what made them post?",
    "context": "Ground strikes only work from a position you can hold, and the person underneath only escapes by breaking that position. Both players learn the ground fight's main problem here, before any strikes are added in From the shot to the pound.",
    "leadsTo": [
      "shot-to-pound",
      "top-and-bottom"
    ]
  },
  {
    "slug": "every-phase",
    "name": "Every phase, once",
    "discipline": "mma",
    "level": "foundation",
    "track": "fundamentals",
    "theme": "One lesson that touches the whole fight: striking range, the tie, the wall, the floor and back up. It's the map the rest of the site fills in.",
    "rounds": "Each game: 3 min, 1 min rest, switch roles. Keep the pace easy; this is about seeing how the phases connect.",
    "games": [
      {
        "slug": "straights-and-teeps",
        "why": "Hold the range with your hands and feet."
      },
      {
        "slug": "strike-to-clinch",
        "why": "Now close the range and get to a tie without getting hit."
      },
      {
        "slug": "get-up",
        "why": "When it goes to the mat, use the wall to get back to your feet."
      }
    ],
    "live": "2 × 4 min: slow MMA. Body-only strikes at light contact, ties and controlled takedowns allowed. Play at a pace where both players can think.",
    "feedback": "Which phase felt most at home? Which one do you want to avoid? That answer is a good guide to which Fight craft lesson to play next.",
    "context": "Most of the site trains one phase at a time. This lesson strings them together so players feel how one phase leads into the next, which is what the MMA lessons in Fight craft are built on.",
    "leadsTo": [
      "strikes-meet-takedowns",
      "phase-control"
    ]
  },
  {
    "slug": "angles-and-low-line",
    "name": "Angles and the low line",
    "discipline": "striking",
    "level": "intermediate",
    "track": "fightcraft",
    "after": [
      "straights-and-loops",
      "kicks-and-defense"
    ],
    "theme": "Stance relationships decide which lines and legs are open. Take an angle, and attack the leg that carries the weight.",
    "rounds": "Each game: 4 min, 1 min rest, switch roles. Change partners every game, and play an opposite-stance partner at least once.",
    "games": [
      {
        "slug": "calf-tax",
        "why": "The lead leg becomes a target. Base and checking come first."
      },
      {
        "slug": "lift-or-pay",
        "why": "Now the leg kick has to be checked, and feints punish a defender who lifts at everything."
      },
      {
        "slug": "open-and-closed",
        "why": "Change the stance relationship so the lead foot battle and the rear kick show up."
      },
      {
        "slug": "parry-and-pivot",
        "why": "Use the lines you just found: redirect, take the angle, counter."
      },
      {
        "slug": "cut-the-cage",
        "why": "Take the angles to the wall. One player cuts off, the other uses angles to escape."
      }
    ],
    "live": "2 × 4 min: body and leg kickboxing starting at the wall. No head contact. Optional Tempo Thief layer.",
    "feedback": "Where was your lead foot when you scored? When did the wall start to matter?"
  },
  {
    "slug": "read-and-hide",
    "name": "Read them, hide from them",
    "discipline": "striking",
    "level": "intermediate",
    "track": "fightcraft",
    "after": [
      "straights-and-loops",
      "kicks-and-defense"
    ],
    "theme": "Good strikers read their partner and are hard to read themselves. Feint, change levels, break your rhythm, and keep fighting after you get hit.",
    "rounds": "Each game: 3 min, 1 min rest, switch roles. Change partners every game.",
    "games": [
      {
        "slug": "make-em-bite",
        "why": "Make them react, then hit the opening the reaction leaves."
      },
      {
        "slug": "high-low",
        "why": "Use one level to open another."
      },
      {
        "slug": "tempo-thief",
        "why": "Add this layer to High-Low. A steady rhythm becomes something to punish."
      },
      {
        "slug": "recover-and-return",
        "why": "Getting hit is part of it. Survive the follow-up and fire back."
      }
    ],
    "live": "2 × 4 min: body and leg kickboxing with the Tempo Thief layer. No head contact.",
    "feedback": "What did your partner do right before they attacked? What did you do that they kept reading?"
  },
  {
    "slug": "strikes-meet-takedowns",
    "name": "Strikes meet takedowns",
    "discipline": "mma",
    "level": "intermediate",
    "track": "fightcraft",
    "after": [
      "shots-and-sprawls",
      "every-phase"
    ],
    "theme": "Striking with a takedown threat, and shooting through a striking threat.",
    "rounds": "Each game: 3 min, 1 min rest, switch roles.",
    "games": [
      {
        "slug": "level-change-tag",
        "why": "Warm up with the Fundamentals game: entries and sprawls, no strikes."
      },
      {
        "slug": "sniper-with-shot",
        "why": "Now the entries have to respect both counters and shots."
      },
      {
        "slug": "off-the-wall",
        "why": "When the shot hits the wall, the fight continues there."
      },
      {
        "slug": "get-up",
        "why": "And when it hits the mat, get back up."
      }
    ],
    "live": "6 min: MMA sparring, body-only strikes, light takedowns.",
    "feedback": "What made your entries safer?"
  },
  {
    "slug": "sprawl-scramble-stand",
    "name": "Sprawl, scramble, stand",
    "discipline": "grappling",
    "level": "intermediate",
    "track": "fightcraft",
    "after": [
      "shots-and-sprawls"
    ],
    "theme": "Takedown defense doesn't end with the sprawl. Win the scramble and get up without giving up your back.",
    "rounds": "Each game: 3 min, 1 min rest, switch roles. Change the start in Scramble Starts every round, and mix wrestlers with non-wrestlers.",
    "games": [
      {
        "slug": "shot-clock",
        "why": "Shots with a follow-up. The defender has to keep defending."
      },
      {
        "slug": "guillotine-tax",
        "why": "A shot with a bad head position gets punished, so shooters find where the head goes."
      },
      {
        "slug": "sprawl-and-punish",
        "why": "After the sprawl, choose between disengaging and the front headlock."
      },
      {
        "slug": "scramble-starts",
        "why": "Start in the messy positions the last three games produce."
      },
      {
        "slug": "stand-and-return",
        "why": "The open-mat get-up, with the back exposed."
      }
    ],
    "live": "5 min: MMA grappling starting from a shot, no strikes. Sprawls and get-ups score, and top players score by holding with a hand free for 3 seconds. Controlled finishes, live only between experienced wrestlers or judoka.",
    "feedback": "When did you know the shot was coming? What gave your back away?"
  },
  {
    "slug": "fight-at-the-fence",
    "name": "Fight at the fence",
    "discipline": "mma",
    "level": "intermediate",
    "track": "fightcraft",
    "after": [
      "hands-and-ties",
      "strikes-meet-takedowns"
    ],
    "theme": "The wall changes everything. Finish takedowns against it, then pin or escape with strikes and takedowns both live. Hot Wall has an optional knees add-on; players who don't train knees play the base game.",
    "rounds": "Each game: 4 min, 1 min rest, switch roles. Rotate partners by size. Play one round on a flat wall and one in a corner if you have one.",
    "games": [
      {
        "slug": "bodylock-battle",
        "why": "Win the bodylock in open space, or get out of it."
      },
      {
        "slug": "finish-on-the-fence",
        "why": "Now the defender has a wall. Keep attacking until they go down."
      },
      {
        "slug": "hot-wall",
        "why": "Add body strikes and takedowns. This is the full mixed wall problem."
      },
      {
        "slug": "get-up-hot",
        "why": "When the wall fight hits the mat, get up and get out."
      }
    ],
    "live": "2 × 5 min: MMA sparring starting at the wall. Body-only strikes, controlled takedowns. No head contact.",
    "feedback": "What got you off the wall? What kept them there?"
  },
  {
    "slug": "shot-to-pound",
    "name": "From the shot to the pound",
    "discipline": "mma",
    "level": "intermediate",
    "track": "fightcraft",
    "after": [
      "balance-before-pound",
      "strikes-meet-takedowns"
    ],
    "theme": "A takedown is only worth what you can do after it. Strike to shoot, land with a hand free, and from the bottom, tie up or get up.",
    "rounds": "Each game: 4 min, 1 min rest, switch roles. Alternate cage and open-mat rounds, and rotate partners so top players face both scramblers and holders.",
    "games": [
      {
        "slug": "punch-to-shot",
        "why": "Hide the level change behind strikes."
      },
      {
        "slug": "land-and-lock",
        "why": "The takedown only counts once you have a hand free."
      },
      {
        "slug": "palms-down",
        "why": "Hold the position and land controlled touches. The partner calls the force."
      },
      {
        "slug": "wall-walk-race",
        "why": "The same problem with the cage behind the bottom player."
      }
    ],
    "live": "2 × 5 min: MMA sparring with body-only strikes standing and open-palm touches on the ground. No head contact. Add the Light Hands layer throughout.",
    "feedback": "What did you do in the first two seconds after landing? Bottom: what made them post?"
  },
  {
    "slug": "top-and-bottom",
    "name": "Hold it or get out",
    "discipline": "ground",
    "level": "intermediate",
    "track": "fightcraft",
    "after": [
      "balance-before-pound"
    ],
    "theme": "The ground positions that decide MMA fights: standing over the guard, passing to a hand-free hold, and the back. Top keeps a hand free; bottom gets up.",
    "rounds": "Each game: two rounds of 3 min with 1 min rest, switching top and bottom between rounds. Play through each point.",
    "games": [
      {
        "slug": "stand-in-guard",
        "why": "Top stands over the guard. Bottom breaks them down, sweeps or stands."
      },
      {
        "slug": "pass-and-hold",
        "why": "Pass, then prove the position by freeing a hand."
      },
      {
        "slug": "keep-the-back",
        "why": "The worst place to be. Keep it and free a hand, or turn in and stand."
      }
    ],
    "live": "2 × 5 min: MMA grappling, no strikes, played continuously. Top scores by holding a hand free for 3 seconds. Bottom scores by sweeping, standing up or escaping the back.",
    "feedback": "Top: when could you free a hand, and when couldn't you? Bottom: what gave you the space to get up?"
  },
  {
    "slug": "clinch-strikes",
    "name": "Knees and elbows in the clinch",
    "kneesElbows": "requires",
    "discipline": "striking",
    "level": "intermediate",
    "track": "fightcraft",
    "after": [
      "hands-and-ties",
      "kicks-and-defense"
    ],
    "theme": "Muay Thai's close range: win position for knees, find lanes for short elbows, and hit on the way out. Only for people who train knees and elbows.",
    "rounds": "Each game: 3 min, 1 min rest, switch roles. Body and shoulder targets only.",
    "games": [
      {
        "slug": "clinch-knees",
        "why": "Win the inside position to knee the body, and keep your posture."
      },
      {
        "slug": "pocket-elbows",
        "why": "Short elbows to the shoulders and chest, with your frame up."
      },
      {
        "slug": "break-and-hit",
        "why": "Leave the clinch with a strike, or punish the exit."
      }
    ],
    "live": "2 × 3 min: Muay Thai clinch with knees to the body and elbows to the shoulders only. Light contact, no head contact.",
    "feedback": "What did you have to win before a knee was open?"
  },
  {
    "slug": "phase-control",
    "name": "Phase control (capstone)",
    "discipline": "mma",
    "level": "advanced",
    "track": "fightcraft",
    "after": [
      "strikes-meet-takedowns",
      "fight-at-the-fence",
      "shot-to-pound"
    ],
    "theme": "Move between striking, clinch and takedowns on purpose, then steer the whole fight toward the phase you want. Break & Hit has an optional knees add-on; players who don't train knees play the base game.",
    "rounds": "Each game: 5 min, 1 min rest, switch roles. Choose Your Fight: 2 × 5 min. Change partners every game.",
    "games": [
      {
        "slug": "strike-to-clinch",
        "why": "Get from striking range into a tie without getting hit."
      },
      {
        "slug": "break-and-hit",
        "why": "Now leave the clinch with a strike, or punish the exit."
      },
      {
        "slug": "catch-and-dump",
        "why": "Kicks have to respect the catch, and a catch becomes a takedown."
      },
      {
        "slug": "striker-vs-wrestler",
        "why": "Each player only scores in one phase. Feel what each style fears."
      },
      {
        "slug": "choose-your-fight",
        "why": "Pick your own phase and steer the fight there, with the Down by Three layer."
      }
    ],
    "live": "Choose Your Fight is the live round: 2 × 5 min at controlled body contact, with the Down by Three layer. No head contact.",
    "feedback": "When did you know which phase they wanted? What did you do to keep the fight in yours?"
  }
];
