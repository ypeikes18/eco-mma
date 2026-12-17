// Game library. One object per game.
// Safety fields:
//   No head contact anywhere: rules say "No head contact." and there is no head-contact version.
//   kneesElbows.status: none | variant (note gives a version without knees/elbows) | requires (players who skip them should skip the game)
// video (optional): a YouTube URL (watch, youtu.be, shorts; a t= start time is kept), or { "url": ..., "caption": ... }. Shown as an embed at the top of the game page.
// skills / alsoTrains: skill ids from data/skills.js (main focus / secondary). layer: true = rules added on top of another game. continuous: true = play goes on through points.
window.ECO_GAMES = [
  {
    "slug": "straights",
    "name": "Straights",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "straight",
      "evade",
      "block",
      "redirect"
    ],
    "weapons": [
      "punches"
    ],
    "tags": [
      "center line",
      "range",
      "posture"
    ],
    "attribution": "Adapted from the Ecological Boxing Games foundations draft.",
    "setup": "Neutral range, normal fight stance. Mark a center line on each player's torso from waistband to upper chest (tape works).",
    "problem": "Land straight shots down the center line while keeping your own center line covered.",
    "a": {
      "task": "Score with straight punches to B's center line.",
      "constraints": "Straight punches only.",
      "win": "Clean touch on the center line."
    },
    "b": {
      "task": "Score with straight punches to A's center line.",
      "constraints": "Straight punches only.",
      "win": "Clean touch on the center line."
    },
    "rules": [
      "Straight punches only.",
      "Target is the torso center line.",
      "No head contact.",
      "Both players attack and defend continuously."
    ],
    "scoring": "1 point for a clean straight touch to the center line. 2 points if you defend a straight and score straight back.",
    "reset": "Play continuously. If an exchange gets messy, step back to neutral range and go again.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Use a wider, kick-aware stance than in boxing. Add the teep as a 'straight' (see Straights & Teeps) as soon as players are comfortable.",
    "variations": [
      "Lead hand vs rear hand only.",
      "Easier: one player attacks and the other only defends. Switch every 30 seconds.",
      "Harder: add a takedown threat. Touching both of your partner's hips scores 2 and stops the exchange."
    ],
    "coachNotes": "Don't coach the feet. A center-line target draws out rotation, level changes and range management on its own. When someone falls in on the cross, let the counter score teach it instead of a correction.",
    "keyBehaviours": [
      "Linear in-and-out movement",
      "Level changes",
      "Rotation through jab and cross",
      "Evading, intercepting or redirecting straights",
      "Posture held while punching"
    ],
    "skills": [
      "strike-straight",
      "range"
    ],
    "alsoTrains": [
      "def-evade",
      "def-block",
      "def-redirect",
      "counter",
      "base-posture"
    ],
    "continuous": true
  },
  {
    "slug": "loops",
    "name": "Loops",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "looping",
      "evade",
      "block"
    ],
    "weapons": [
      "punches"
    ],
    "tags": [
      "rotation",
      "guard placement"
    ],
    "attribution": "Adapted from the Ecological Boxing Games foundations draft.",
    "setup": "Neutral range, normal fight stance.",
    "problem": "Score with looping shots on the shoulders and flanks while protecting yours.",
    "a": {
      "task": "Land hooks and overhands to B's shoulders or flanks.",
      "constraints": "Looping punches only.",
      "win": "Clean touch on a shoulder or flank."
    },
    "b": {
      "task": "Land hooks and overhands to A's shoulders or flanks.",
      "constraints": "Looping punches only.",
      "win": "Clean touch on a shoulder or flank."
    },
    "rules": [
      "Looping punches only.",
      "Targets: both shoulders, both flanks.",
      "No head contact.",
      "Light, playful contact."
    ],
    "scoring": "One point per clean looping touch.",
    "reset": "Play through every point.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Looping punches pull the guard wide, which opens the body for level changes. Move on to Loops & Round Kicks so the same rotation reaches the legs.",
    "variations": [
      "Make the flank worth 2 and the shoulder worth 1.",
      "Easier: one player loops and the other only defends, using pulls and fades."
    ],
    "coachNotes": "Let players discover how turning the body opens and closes each target. Early attempts will look clumsy. That's part of learning, not a problem to fix.",
    "keyBehaviours": [
      "Rotational shots",
      "Guard placement that responds to the threat",
      "Pulls and fades",
      "Distance management"
    ],
    "skills": [
      "strike-looping"
    ],
    "alsoTrains": [
      "def-block",
      "def-evade",
      "range",
      "base-posture"
    ],
    "continuous": true
  },
  {
    "slug": "loops-vs-straights",
    "name": "Loops vs Straights",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "straight",
      "looping",
      "evade",
      "block",
      "redirect"
    ],
    "weapons": [
      "punches"
    ],
    "tags": [
      "decision making",
      "guard placement",
      "asymmetric"
    ],
    "attribution": "Adapted from the Ecological Boxing Games foundations draft.",
    "setup": "Neutral range, normal fight stance. Switch roles each round.",
    "problem": "Each player has a different weapon and a different target. Attack your target while covering the one your partner is hunting.",
    "a": {
      "task": "Score with looping punches to shoulders and flanks.",
      "constraints": "Looping punches only. Defend your center line.",
      "win": "Clean looping touch."
    },
    "b": {
      "task": "Score with straight punches down the center line.",
      "constraints": "Straight punches only. Defend shoulders and flanks.",
      "win": "Clean straight touch."
    },
    "rules": [
      "A: loops only. B: straights only.",
      "No head contact.",
      "Continuous exchange."
    ],
    "scoring": "One point per clean touch. Play two rounds and swap roles.",
    "reset": "Play through every point.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "The straight vs looping matchup is the backbone of MMA striking range. Next, give the straights player a teep and the loops player a round kick.",
    "variations": [
      "Straights player gets the teep.",
      "Loops player gets the low round kick.",
      "Add the cage: one player starts with back near the wall."
    ],
    "coachNotes": "This is a decision-making game. Each player keeps choosing where the guard goes and when an attack is worth the risk. A good question between rounds: 'Where was your guard when you scored?'",
    "keyBehaviours": [
      "Guard placement decisions",
      "Protecting one zone while attacking another",
      "Timing entries and exits",
      "Balancing offense with defense"
    ],
    "skills": [
      "strike-straight",
      "strike-looping",
      "def-block"
    ],
    "alsoTrains": [
      "range",
      "def-evade",
      "entries",
      "exits",
      "rhythm-timing",
      "reading"
    ],
    "continuous": true
  },
  {
    "slug": "straights-and-teeps",
    "name": "Straights & Teeps",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "straight",
      "kicks",
      "evade",
      "redirect"
    ],
    "weapons": [
      "punches",
      "kicks"
    ],
    "tags": [
      "range",
      "kicking range",
      "center line"
    ],
    "setup": "Start at kicking range, a step outside punching range.",
    "problem": "Use straight punches and push kicks to control the line between you. Score on the center line without getting caught walking in.",
    "a": {
      "task": "Score with straights or a teep to the belly or chest.",
      "constraints": "Straight weapons only: jab, cross, teep (lead or rear).",
      "win": "Clean touch on the center line."
    },
    "b": {
      "task": "Score with straights or a teep to the belly or chest.",
      "constraints": "Straight weapons only.",
      "win": "Clean touch on the center line."
    },
    "rules": [
      "Straight punches and teeps only.",
      "Teeps push, they don't stomp. Controlled contact.",
      "No head contact.",
      "A caught teep is a free point for the catcher."
    ],
    "scoring": "Punch to the center line = 1. Teep to the belly = 1. Catch a teep = 1.",
    "reset": "Reset to kicking range after a catch.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "The teep teaches range and punishes people walking in, which also sets up the level change in MMA.",
    "variations": [
      "Only teeps score. Punches are just for setting them up.",
      "Redirecting a teep and stepping to an angle scores 2.",
      "Put a wall behind one player."
    ],
    "coachNotes": "Players find the teep's range on their own. Watch for some learning to stop forward pressure with it, and others learning to draw the teep out and counter it.",
    "keyBehaviours": [
      "Using the teep to stop pressure",
      "Redirecting and parrying teeps",
      "Reading kicking range vs punching range",
      "Counters off a missed teep"
    ],
    "skills": [
      "kick-teep",
      "range",
      "def-intercept"
    ],
    "alsoTrains": [
      "strike-straight",
      "def-kick-catch",
      "def-redirect",
      "counter"
    ]
  },
  {
    "slug": "loops-and-round-kicks",
    "name": "Loops & Round Kicks",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "looping",
      "kicks",
      "block",
      "evade"
    ],
    "weapons": [
      "punches",
      "kicks"
    ],
    "tags": [
      "rotation",
      "checking kicks",
      "body kicks"
    ],
    "setup": "Neutral range. Shin pads recommended.",
    "problem": "Score with looping punches to the shoulders and flanks, and round kicks to the legs and body, while protecting the same targets.",
    "a": {
      "task": "Score with hooks, overhands, and round kicks.",
      "constraints": "Looping weapons only.",
      "win": "Clean touch to a legal target."
    },
    "b": {
      "task": "Score with hooks, overhands, and round kicks.",
      "constraints": "Looping weapons only.",
      "win": "Clean touch to a legal target."
    },
    "rules": [
      "Round kicks to the thigh or body only, at about 30% power.",
      "Hooks and overhands to shoulders and flanks.",
      "No head contact.",
      "A checked kick scores for the checker."
    ],
    "scoring": "Punch = 1, kick = 1, check or catch = 1.",
    "reset": "Play through every point.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Kicking from an MMA stance means accepting the risk of a caught kick and a takedown. In the progression the catcher can take the leg.",
    "variations": [
      "Kicks only. Hands are for defense.",
      "Calf kicks only.",
      "Harder, for grapplers: a caught kick can be turned into a takedown attempt."
    ],
    "coachNotes": "Let players find the link between a looping punch and a round kick: the same rotation at a different height. Don't teach the check. Score it, and players will find it.",
    "keyBehaviours": [
      "Kicking off a looping punch",
      "Checking and evading kicks",
      "Changing levels between punches and kicks",
      "Recovering stance after kicks"
    ],
    "skills": [
      "kick-round",
      "strike-looping",
      "def-kick-check"
    ],
    "alsoTrains": [
      "strike-level-mix",
      "def-evade",
      "def-kick-catch",
      "base-posture"
    ],
    "continuous": true
  },
  {
    "slug": "kick-catch-return",
    "name": "Kick, Catch, Return",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "kicks",
      "evade",
      "block",
      "redirect"
    ],
    "weapons": [
      "kicks",
      "punches"
    ],
    "tags": [
      "read and react",
      "counters",
      "defense"
    ],
    "attribution": "Structure adapted from Read, React & Return (Ecological Boxing Games draft).",
    "setup": "Kicking range. A attacks, B defends. Switch every round.",
    "problem": "A attacks with one of two kicks. B has to read which one, deal with it by evading, blocking, catching or redirecting, and return fire.",
    "a": {
      "task": "Land a round kick to the body or a teep, then get out safely.",
      "constraints": "Choose one of two kicks per entry. Disguise which one.",
      "win": "Clean kick and exit without being countered."
    },
    "b": {
      "task": "Read the kick, deal with it, then counter.",
      "constraints": "Any defense: evade, check, catch, redirect. Counter with punches to the body or a kick.",
      "win": "Clean defense followed by a clean counter."
    },
    "rules": [
      "A chooses between two kicks only. Avoid one predictable weapon.",
      "No head contact.",
      "Body and leg targets only.",
      "B's defense isn't prescribed."
    ],
    "scoring": "A: 1 per clean kick and exit. B: 1 per clean defense, 2 for defense plus counter.",
    "reset": "After each exchange.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "In MMA a caught kick is a takedown. Once both players grapple, B can turn a catch into a single-leg.",
    "variations": [
      "Layer on Make 'Em Bite so A can feint.",
      "A can throw one punch before the kick.",
      "Catch to Takedown (grapplers only): after a catch, B can turn the caught kick into a takedown. B scores 2 for a takedown that ends on top with a hand free. A scores 2 for freeing the leg and firing back."
    ],
    "coachNotes": "The choice between two kicks is what keeps this game honest. If A always throws the same kick, B just runs a planned answer. Keep both options live.",
    "keyBehaviours": [
      "Reading kick shapes early",
      "Choosing the defense in the moment",
      "Returning fire straight after defending",
      "Disguising kicks"
    ],
    "skills": [
      "def-kick-catch",
      "counter",
      "reading"
    ],
    "alsoTrains": [
      "kick-round",
      "kick-teep",
      "def-kick-check",
      "def-evade",
      "def-redirect",
      "hard-to-read",
      "exits",
      "int-catch-kick-td"
    ]
  },
  {
    "slug": "evade-block-redirect",
    "name": "Evade, Block, Redirect",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "evade",
      "block",
      "redirect"
    ],
    "weapons": [
      "punches",
      "kicks"
    ],
    "tags": [
      "defense",
      "long guard"
    ],
    "attribution": "Draws on Ole Ole and Redirecting from Long Guard (Ecological Boxing Games draft).",
    "setup": "Mid range. A attacks at a controlled pace. B defends.",
    "problem": "B has to keep A's strikes off the body using any mix of evasion, blocking and redirection, without running away.",
    "a": {
      "task": "Land controlled strikes to the body and shoulders.",
      "constraints": "Punches and kicks at 30–50% speed.",
      "win": "Clean touch."
    },
    "b": {
      "task": "Deny clean touches without leaving the exchange.",
      "constraints": "Stay inside the area. You may counter now and then to keep A honest.",
      "win": "Fewer clean touches than last round."
    },
    "rules": [
      "Body, shoulders and legs are targets.",
      "No head contact.",
      "B must stay inside the area (tape or mat boundaries)."
    ],
    "scoring": "Count A's clean touches per round. B tries to lower the count each round.",
    "reset": "Play through every point in 2-minute rounds.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "MMA defense has to work against punches, kicks and level changes. Progress by letting A shoot for the hips occasionally.",
    "variations": [
      "Restrict B to evading only, then to redirecting only, so they feel the difference.",
      "Long guard: B extends the arms as a frame to keep strikes at a distance.",
      "Put a wall behind B."
    ],
    "coachNotes": "Defense is mostly a problem of perception: where is the strike coming from, and where is it going? Don't prescribe a block. Over a few rounds, B should look less rigid and more relaxed.",
    "keyBehaviours": [
      "Choosing between evade, block and redirect",
      "Long-guard framing",
      "Fading with posture",
      "Defending without retreating"
    ],
    "skills": [
      "def-evade",
      "def-block",
      "def-redirect"
    ],
    "alsoTrains": [
      "composure",
      "counter",
      "def-kick-check"
    ],
    "continuous": true
  },
  {
    "slug": "calf-tax",
    "name": "Calf Tax",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "kicks",
      "straight",
      "block"
    ],
    "weapons": [
      "punches",
      "kicks"
    ],
    "tags": [
      "low kicks",
      "calf kicks",
      "base",
      "checking kicks",
      "stance relationship"
    ],
    "skills": [
      "kick-low",
      "def-kick-check",
      "base-posture"
    ],
    "alsoTrains": [
      "stance-relationship",
      "counter",
      "strike-straight"
    ],
    "setup": "Kicking range. Shin pads on. Round one: closed stance (same stance). Round two: open stance (one player southpaw).",
    "problem": "Kick your partner's lead leg while keeping your own base. A heavy, planted lead leg gets taxed, and so does a kicker who gets caught on one leg.",
    "a": {
      "task": "Kick B's lead leg.",
      "constraints": "Low and calf kicks, about 30% power. Straight punches to the body to set them up.",
      "win": "Clean leg kick without being countered."
    },
    "b": {
      "task": "Same as A.",
      "constraints": "Same as A.",
      "win": "Same as A."
    },
    "rules": [
      "Kicks to the calf or thigh only. Never the knee joint.",
      "About 30% power, shin pads on.",
      "Straight punches to the body only.",
      "No head contact.",
      "Switch the stance relationship every round."
    ],
    "scoring": "Clean leg kick = 1. Checked or lifted kick = 1 to the defender. Straight to the body while the kicker is on one leg = 2.",
    "reset": "Back to kicking range after a check.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "In MMA a heavy lead leg gets kicked and a light one gets shot on. Progress by letting the kicked player touch both hips after a kick for 2, so kickers learn to kick from a stance that also defends the takedown.",
    "variations": [
      "Calf kick only: a smaller target, so timing matters more.",
      "Easier: the defender can only check or lift, no counters.",
      "Takedown threat: a two-hand hip touch after a missed kick scores 2.",
      "Layer Tempo Thief to punish kicking on a predictable beat."
    ],
    "coachNotes": "Don't teach the check or where to put weight. The scoring makes a planted lead leg expensive, and players will find lighter stances, lifts and steps on their own. Compare rounds: ask what changed when the stances were open.",
    "keyBehaviours": [
      "A lighter lead leg under threat",
      "Checking or lifting in time",
      "Kicking off a punch, not from a standstill",
      "Punishing a kicker on one leg",
      "Picking a different leg in open stance"
    ],
    "continuous": true
  },
  {
    "slug": "open-and-closed",
    "name": "Open & Closed",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "straight",
      "kicks"
    ],
    "weapons": [
      "punches",
      "kicks"
    ],
    "tags": [
      "stance relationship",
      "southpaw",
      "angles",
      "lead foot",
      "body kicks"
    ],
    "skills": [
      "stance-relationship",
      "angles",
      "kick-round"
    ],
    "alsoTrains": [
      "strike-straight",
      "space-cutoff",
      "def-kick-catch"
    ],
    "setup": "Open stance: one orthodox, one southpaw. If you're both orthodox, one of you plays southpaw and you switch next round. Mid range, shin pads on.",
    "problem": "In open stance both lead feet want the outside. Score while your lead foot is outside your partner's, and find the lines that position opens.",
    "a": {
      "task": "Score to the body or legs.",
      "constraints": "Punches to body and shoulders. Round kicks and teeps to body and legs, 30% power.",
      "win": "Clean score, worth double from the outside foot position."
    },
    "b": {
      "task": "Same as A.",
      "constraints": "Same as A.",
      "win": "Same as A."
    },
    "rules": [
      "Punches to the body and shoulders. Kicks to the body and legs.",
      "No head contact.",
      "'Outside' means your lead foot is on the far side of your partner's lead foot when you land.",
      "Score yourself honestly. If in doubt, it's a single point.",
      "Body kicks at about 30% power."
    ],
    "scoring": "Clean touch = 1. Clean touch from the outside foot position = 2. Catching a body kick = 1.",
    "reset": "Play through every point.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "MMA fighters face both stances. The rear body kick and the cross down the middle are the big open-stance weapons, and the takedown threat limits how far you can step outside. Progress by adding a two-hand hip touch for 2.",
    "variations": [
      "Closed-stance round for comparison: no double points.",
      "Rear weapons only: cross and rear kick.",
      "Advanced: allow stance switches. Switching and landing in the same exchange scores 2."
    ],
    "coachNotes": "Don't explain the lead foot battle first. Let the double score reveal it. Watch for hand fighting with the lead hands, stepping outside before throwing, and the rear body kick appearing. Ask: 'Which weapon worked from the outside?'",
    "keyBehaviours": [
      "Fighting for the outside foot position",
      "Lead hand fighting",
      "Rear body kick and cross down the middle",
      "Turning to keep the partner in front"
    ],
    "continuous": true
  },
  {
    "slug": "stop-sign",
    "name": "Stop Sign",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "straight",
      "kicks",
      "evade"
    ],
    "weapons": [
      "punches",
      "kicks"
    ],
    "tags": [
      "intercept",
      "teep",
      "jab",
      "entries",
      "pressure"
    ],
    "skills": [
      "def-intercept",
      "kick-teep",
      "entries"
    ],
    "alsoTrains": [
      "range",
      "pressure-counter",
      "feints"
    ],
    "setup": "Tape a back line about 4 m behind B. Start at long kicking range. A walks forward, B defends.",
    "problem": "A wants to walk B back to the line. B wants to hit A on the way in, before A reaches punching range.",
    "a": {
      "task": "Get in on B, or walk B to the line.",
      "constraints": "No strikes. Feint, change speed, change angle, parry.",
      "win": "A palm on B's chest without being hit first, or B on the line."
    },
    "b": {
      "task": "Stop the entry.",
      "constraints": "Jab and teep to the body only. Step back or sideways.",
      "win": "A clean jab or teep that stops A coming in."
    },
    "rules": [
      "A doesn't strike in the base game.",
      "B: jab and teep to the body only.",
      "Teeps push, they don't stomp.",
      "No head contact.",
      "Each exchange ends on a score."
    ],
    "scoring": "B: clean intercept = 1. A: palm on the chest = 1, B on the line = 2.",
    "reset": "Back to start after every point.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Intercepts are how strikers keep wrestlers out. Progress by letting A change level and touch both hips for 2. Now B has to stop the walk-in and still sprawl on the shot.",
    "variations": [
      "A can strike once inside punching range.",
      "A can shoot: a two-hand hip touch scores 2.",
      "Remove the line for more space, or put B's back on a wall for less."
    ],
    "coachNotes": "A's job is to make B's job hard, with feints, rhythm changes and angles. B will find that the jab and teep work when they're timed to A's step, not thrown at a still target. Don't teach the stop. Missed intercepts teach the timing.",
    "keyBehaviours": [
      "Intercepts timed to the step in",
      "The teep used as a fence",
      "Feints and angled entries from A",
      "Retreating on an angle, not straight back"
    ]
  },
  {
    "slug": "parry-and-pivot",
    "name": "Parry & Pivot",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "straight",
      "kicks",
      "redirect"
    ],
    "weapons": [
      "punches",
      "kicks"
    ],
    "tags": [
      "redirect",
      "parry",
      "angles",
      "counters"
    ],
    "skills": [
      "def-redirect",
      "angles",
      "counter"
    ],
    "alsoTrains": [
      "exits",
      "stance-relationship"
    ],
    "setup": "Mid range. A attacks, B defends. Switch every round.",
    "problem": "B redirects A's attack and uses it to get to an angle, then counters before A can turn to face.",
    "a": {
      "task": "Land straights or teeps to B's body.",
      "constraints": "Straights and teeps only, about 50% speed. Turn to face B after every attack.",
      "win": "Clean touch, or facing B again before the counter lands."
    },
    "b": {
      "task": "Redirect, get off the line, counter.",
      "constraints": "Parries and redirects only, no blocks. Counter with any punch or kick to the body.",
      "win": "A counter from an angle before A faces you."
    },
    "rules": [
      "A: straights and teeps only.",
      "B: parries and redirects only.",
      "Body targets.",
      "No head contact.",
      "B's counter only counts if A hasn't turned to face B yet."
    ],
    "scoring": "A: clean touch = 1, facing B before the counter = 1. B: redirect and angle counter = 2.",
    "reset": "After each exchange.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "The angle off a redirect is also the angle that kills a takedown entry. Progress by letting A follow a missed straight with a two-hand hip touch.",
    "variations": [
      "A adds a round kick, so B has to choose between redirecting and checking.",
      "B can evade or redirect.",
      "Raise A to 70% speed once B scores regularly."
    ],
    "coachNotes": "Don't show the pivot. Because counters only count before A turns, standing in front of A doesn't pay, and B will find steps and pivots. Watch for B reaching for the parry. The score punishes it, because A's next shot lands.",
    "keyBehaviours": [
      "Small parries, not reaches",
      "Stepping off the line with the redirect",
      "Countering before the partner squares up",
      "A learning to turn and face again"
    ]
  },
  {
    "slug": "loosy-goosey",
    "name": "Loosy Goosey",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "evade",
      "straight",
      "looping"
    ],
    "weapons": [
      "punches"
    ],
    "tags": [
      "evasion",
      "hands low",
      "fades and pulls",
      "playful"
    ],
    "attribution": "Adapted from the Ecological Boxing Games foundations draft.",
    "skills": [
      "def-evade",
      "range",
      "rhythm-timing"
    ],
    "alsoTrains": [
      "hard-to-read",
      "reading",
      "angles",
      "base-posture",
      "force-regulation"
    ],
    "setup": "A loose, playful range, just outside where a step and a punch would land. Both players keep their hands low, around the waist. Rounds of 2 minutes. It works well at the end of a class.",
    "problem": "With no guard to hide behind, land a clean hit on your partner's upper body and make them miss with your feet and body.",
    "a": {
      "task": "Land clean hits on B's shoulders, chest or flanks while staying hard to hit.",
      "constraints": "Hands start low and go back low after every strike. Defend with footwork, fades, pulls and turns, not your arms.",
      "win": "Clean hit to the upper body."
    },
    "b": {
      "task": "Same as A.",
      "constraints": "Same as A.",
      "win": "Same as A."
    },
    "rules": [
      "Hands stay low and loose, around the waist, between strikes.",
      "Targets: shoulders, chest and flanks. No head contact.",
      "No blocking or parrying. Get out of the way instead.",
      "Any punch, including quick whips with the back of the hand.",
      "Light touches only."
    ],
    "scoring": "One point per clean hit to the upper body. Grazes don't count.",
    "reset": "Play through every point.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "This isn't teaching anyone to fight with their hands down. It's a range and evasion problem. In MMA the hands often sit lower than in boxing, to hand fight, frame and catch kicks, so the feet and body have to do more of the defending. Progress by letting either player touch both of the other's hips for 2, so the evasive, upright posture has to stay ready for a level change.",
    "variations": [
      "Harder: make them miss, make them pay. A hit straight after your partner misses scores 2.",
      "Harder: add teeps and round kicks to the body at touch contact. Evade them with the feet.",
      "Harder: takedown threat. A two-hand hip touch scores 2, so you can't fade away by leaning back on your heels.",
      "Easier: one player only evades for 30 seconds while the other hunts, then swap.",
      "Layer on Make 'Em Bite so players feint to draw a reaction before they hit."
    ],
    "coachNotes": "The low hands take away the easy answer, the block, so players have to solve the problem with range, timing and movement. Keep it light and playful. Laughing is fine. Don't coach the fades or the footwork. Watch players start to move with their partner instead of just away. This also works as a lead-in to head-movement games.",
    "keyBehaviours": [
      "Loose, relaxed movement",
      "Fades, pulls and turns to make the hit miss",
      "Small foot repositions rather than big retreats",
      "Moving in time with the partner",
      "Quick, sniping hits from low hands",
      "Hitting as the partner comes in or misses"
    ],
    "continuous": true
  },
  {
    "slug": "cross-shoulder-tags",
    "name": "Cross-Shoulder Tags",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "straight",
      "looping",
      "block"
    ],
    "weapons": [
      "punches"
    ],
    "tags": [
      "rotation",
      "set-ups",
      "combinations",
      "stance relationship"
    ],
    "attribution": "Adapted from the Ecological Boxing Games foundations draft.",
    "skills": [
      "strike-straight",
      "combo-flow",
      "base-posture"
    ],
    "alsoTrains": [
      "def-block",
      "def-evade",
      "range",
      "strike-looping",
      "feints"
    ],
    "setup": "Neutral range. Both players in the same stance, or square 50/50. Rounds of 2–3 minutes.",
    "problem": "Your lead hand can only score on the opponent's lead shoulder and your rear hand on their rear shoulder. Turn through your shots, and set them up, to reach the shoulder you need.",
    "a": {
      "task": "Tag B's lead shoulder with your lead hand and B's rear shoulder with your rear hand.",
      "constraints": "Shoulder tags only score with the matching hand. Body shots are allowed as set-ups.",
      "win": "Clean tag on the matching shoulder, best of all straight after another strike."
    },
    "b": {
      "task": "Same as A.",
      "constraints": "Same as A.",
      "win": "Same as A."
    },
    "rules": [
      "Lead hand scores on the opponent's lead shoulder. Rear hand scores on the opponent's rear shoulder.",
      "Punches to the chest, belly or flanks are allowed but don't score. They're for setting up.",
      "Box live and unscripted inside the rule.",
      "No head contact.",
      "Light contact."
    ],
    "scoring": "Matching-shoulder tag = 1. A matching-shoulder tag straight after another strike in the same combination (landed or blocked) = 2.",
    "reset": "Play through every point.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "The turn of the trunk that gets the rear hand across to the far shoulder is the same turn that powers the round kick, and it has to happen without overcommitting in front of a wrestler. Progress by adding a round kick to the thigh off the same turn, then a takedown threat: a two-hand hip touch scores 2 on anyone who spins themselves off balance.",
    "variations": [
      "Change the stance relationship: one player southpaw. Ask what changed about which shoulder was easy to reach.",
      "Harder: only the 2-point tags count, so every score has to be set up.",
      "Harder: add a round kick to the thigh, worth 1, thrown off the same rotation as the rear hand.",
      "Harder: takedown threat. A two-hand hip touch scores 2.",
      "Easier: lead hand only for one round, then rear hand only."
    ],
    "coachNotes": "The rear shoulder sits across the body, so the arm alone can't reach it. Players have to turn through the shot. The 2-point combination rewards making the guard move first: a touch on one side often turns the shoulder you want towards you. Defending one shoulder by turning it away exposes the other, which is exactly the problem. Don't explain rotation mechanics. Ask 'what made the far shoulder easy to reach?'",
    "keyBehaviours": [
      "Turning through the rear hand instead of reaching with the arm",
      "Body shots or the other hand used to move the guard",
      "Balance and stance kept after turning",
      "Shoulders turned away to defend, and the other side covered",
      "Range adjusted to reach each shoulder"
    ],
    "continuous": true
  },
  {
    "slug": "lift-or-pay",
    "name": "Lift or Pay",
    "discipline": "striking",
    "level": "foundation",
    "core": [
      "kicks",
      "block",
      "straight"
    ],
    "weapons": [
      "kicks",
      "punches"
    ],
    "tags": [
      "checking kicks",
      "low kicks",
      "set-ups",
      "feints",
      "asymmetric"
    ],
    "skills": [
      "def-kick-check",
      "kick-round",
      "reading"
    ],
    "alsoTrains": [
      "hard-to-read",
      "feints",
      "combo-flow",
      "counter",
      "base-posture",
      "force-regulation"
    ],
    "setup": "Kicking range. Shin guards on both players. A kicks, B checks. Rounds of 2 minutes, then switch roles.",
    "problem": "A wants to land round kicks on the thigh. B wants to check them and fire back. B only scores the check if it's a real kick, and gets punished for lifting the leg at a fake.",
    "a": {
      "task": "Land round kicks on B's thighs. Use punches and feints to set them up, and to catch B lifting the leg for nothing.",
      "constraints": "Round kicks to the thigh at about 30% power. Straight punches to the body as set-ups.",
      "win": "Clean kick to the thigh, best of all straight after a punch."
    },
    "b": {
      "task": "Check the real kicks with the shin, then return to the body. Jab to the body whenever you like to keep A honest.",
      "constraints": "Check with the shin, not the point of the knee, and don't drive into the kick. Straight punches to the body only.",
      "win": "Check followed by a return to the body before A has reset."
    },
    "rules": [
      "Round kicks to the inside or outside thigh only. Never the knee joint. No calf kicks in the base game.",
      "Kicks at about 30% power. Shin guards on both players.",
      "Checks meet the kick with the shin. Don't stomp or drive the knee into it.",
      "Punches are straight punches to the chest or belly.",
      "No head contact.",
      "Switch roles every round."
    ],
    "scoring": "A: clean thigh kick = 1, kick straight after a punch = 2, punch to the body while B is on one leg with no kick coming = 2. B: jab to the body = 1, check = 1, check then a return to the body before A has both feet down = 2.",
    "reset": "Play through every point. If players drift out of kicking range, step back in.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "In MMA every check puts you on one leg in front of someone who might shoot, and lifting at every feint makes you easy to take down. Progress by letting A touch both of B's hips for 2 whenever B is on one leg, so B learns to check and land balanced, or to step out instead.",
    "variations": [
      "Harder: A may shoot. A two-hand hip touch while B is on one leg scores 2. B can sprawl.",
      "Harder: add calf kicks, for experienced players with good shin guards only.",
      "Harder: both players kick and check. Play it with both roles at once.",
      "Easier: no feints and no punishing for lifting. B just learns to see the kick and lift in time.",
      "Easier: B checks only, no returns, for the first round.",
      "Layer on Make 'Em Bite so A gets more from feints."
    ],
    "coachNotes": "B has to learn what a real kick looks like early, not just how to lift a leg, and A has to learn to hide the kick and to throw it when B's weight is on the leg. Kicks that come off a punch, or as B steps in to jab, are much harder to check, and the scoring pays A for finding that. Don't teach the check or where to put weight. Keep power low: a checked kick at full power hurts both players and stops the learning. Ask B 'what told you the real one was coming?' and A 'when could B not lift in time?'",
    "keyBehaviours": [
      "B lifts only for real kicks and stays on both feet for feints",
      "B fires back straight off the check",
      "A kicks off a punch rather than from a standstill",
      "A kicks as B steps in or jabs",
      "A feints a kick and punches as the leg lifts",
      "Both players regain stance quickly after a kick or a check"
    ],
    "continuous": true
  },
  {
    "slug": "make-em-bite",
    "name": "Make 'Em Bite",
    "discipline": "striking",
    "level": "intermediate",
    "core": [
      "straight",
      "looping",
      "kicks"
    ],
    "weapons": [
      "punches",
      "kicks"
    ],
    "tags": [
      "feints",
      "layerable",
      "reading"
    ],
    "attribution": "From the Ecological Boxing Games draft. Extended with kick feints.",
    "setup": "Add this on top of any striking game.",
    "problem": "Use feints to make your partner react, then attack the opening the reaction creates.",
    "a": {
      "task": "Draw a reaction, then score off it.",
      "constraints": "Real scoring attempts only after a feint.",
      "win": "A score that came from a reaction."
    },
    "b": {
      "task": "Don't overreact. Defend and counter.",
      "constraints": "Follow the base game's rules.",
      "win": "Ignore a feint, or counter off one."
    },
    "rules": [
      "Inherit targets and weapons from the base game.",
      "No head contact."
    ],
    "scoring": "A: 2 for a score off a reaction. B: 1 for a counter off a feint.",
    "reset": "Per the base game.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "In MMA, a level-change feint or a kick feint draws bigger reactions than a hand feint. Allow both.",
    "variations": [
      "Kick feint into punch.",
      "Level-change feint into strike.",
      "Both players feint."
    ],
    "coachNotes": "The goal isn't to feint a lot. It's to learn which feints actually make people react, and what to do with the reaction.",
    "keyBehaviours": [
      "Reading reactions",
      "Feinting with the legs and level",
      "Becoming less readable",
      "Attacking after the reaction"
    ],
    "skills": [
      "feints",
      "reading"
    ],
    "alsoTrains": [
      "hard-to-read",
      "rhythm-timing"
    ]
  },
  {
    "slug": "clinch-knees",
    "name": "Clinch Knees",
    "discipline": "striking",
    "level": "intermediate",
    "core": [
      "knees",
      "block"
    ],
    "weapons": [
      "knees",
      "clinch"
    ],
    "tags": [
      "clinch",
      "posture",
      "Muay Thai"
    ],
    "setup": "Both players start in a neutral collar-tie and bicep clinch.",
    "problem": "Win clinch position to land knees to the body, while keeping your own posture.",
    "a": {
      "task": "Break B's posture and land controlled knees to the body.",
      "constraints": "Knees to the body and thighs only, at about 25% power.",
      "win": "Clean knee touch from a dominant tie."
    },
    "b": {
      "task": "Break A's posture and land controlled knees to the body.",
      "constraints": "Knees to the body and thighs only, at about 25% power.",
      "win": "Clean knee touch from a dominant tie."
    },
    "rules": [
      "Knees to the body and thighs only, controlled.",
      "No head contact. No knees to the head, ever.",
      "No sweeps or throws in the base game."
    ],
    "scoring": "One point per clean knee from a dominant tie.",
    "reset": "If one player lands 3 knees in a row, reset to the neutral clinch.",
    "kneesElbows": {
      "status": "variant",
      "note": "No knees/elbows variant: Posture Wars. Same start and the same fight for ties, but you score by holding your partner's head below their hips for 2 seconds, instead of kneeing."
    },
    "mmaLink": "Against the cage, the same clinch problem includes takedowns. Progress to Off the Wall.",
    "variations": [
      "Posture Wars, with no knees (see the note above).",
      "Score 1 for off-balancing your partner so they have to step to recover.",
      "Play with one player's back to the wall."
    ],
    "coachNotes": "Let players find frames, inside ties and hip positions for themselves. With a new group, score posture rather than knees.",
    "keyBehaviours": [
      "Inside position",
      "Posture recovery",
      "Frames on the hips and neck",
      "Off-balancing"
    ],
    "skills": [
      "strike-knee",
      "clinch-inside-position",
      "clinch-posture"
    ],
    "alsoTrains": [
      "hand-fight",
      "off-balance"
    ],
    "continuous": true
  },
  {
    "slug": "high-low",
    "name": "High-Low",
    "discipline": "striking",
    "level": "intermediate",
    "core": [
      "straight",
      "looping",
      "kicks",
      "block"
    ],
    "weapons": [
      "punches",
      "kicks"
    ],
    "tags": [
      "levels",
      "combinations",
      "body",
      "leg kicks"
    ],
    "skills": [
      "strike-level-mix",
      "combo-flow",
      "rhythm-timing",
      "kick-low"
    ],
    "alsoTrains": [
      "feints",
      "reading",
      "def-block"
    ],
    "setup": "Mid range, shin pads on. Three target bands: thigh, body (belly and ribs), and upstairs (chest and shoulders).",
    "problem": "The guard can't cover every level at once. Use one level to open another.",
    "a": {
      "task": "Land on one band, then on a different band.",
      "constraints": "Punches, round kicks and teeps. Leg kicks to the thigh only.",
      "win": "Clean scores on two different bands in one exchange."
    },
    "b": {
      "task": "Same as A.",
      "constraints": "Same as A.",
      "win": "Same as A."
    },
    "rules": [
      "Three bands: thigh, body, chest and shoulders.",
      "No head contact. 'Upstairs' means chest and shoulders.",
      "Kicks at about 30% power.",
      "An exchange ends when someone leaves range or 3 seconds pass without a strike."
    ],
    "scoring": "Clean touch = 1. A touch on a different band from your previous strike in the same exchange = 2.",
    "reset": "Play through every point.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "In MMA the lowest level is the takedown. Progress by making the level change a fourth band: a two-hand hip touch after an upstairs strike scores 3 (see Punch to Shot).",
    "variations": [
      "Kicks only on the low band, hands only upstairs.",
      "One player attacks, the other defends and counters, then switch.",
      "Add the hip-touch band."
    ],
    "coachNotes": "Don't hand out combinations. Players find that a level switch only works when the first shot draws a reaction. A set pattern stops working once the partner learns it. That's the point, so let it happen.",
    "keyBehaviours": [
      "Using one strike to draw the guard",
      "Changing levels inside an exchange",
      "A guard that moves with the threat",
      "Combinations built on reactions, not patterns"
    ],
    "continuous": true
  },
  {
    "slug": "cut-the-cage",
    "name": "Cut the Cage",
    "discipline": "striking",
    "level": "intermediate",
    "core": [
      "straight",
      "looping",
      "kicks",
      "evade"
    ],
    "weapons": [
      "punches",
      "kicks"
    ],
    "tags": [
      "cage",
      "pressure",
      "cutting off",
      "angles",
      "exits"
    ],
    "skills": [
      "space-cutoff",
      "cage-awareness",
      "strike-cage",
      "angles"
    ],
    "alsoTrains": [
      "exits",
      "pressure-counter",
      "composure"
    ],
    "setup": "A section of cage or wall about 5 m wide, with tape marking the sides. Start in the middle of the space at kicking range. 2-minute rounds, then switch.",
    "problem": "A pressures B onto the wall by cutting off space. B stays off it, and if trapped, strikes and gets out along the wall on an angle.",
    "a": {
      "task": "Trap B on the wall and score there.",
      "constraints": "Punches and kicks to the body. Your shots only count when B is within a step of the wall.",
      "win": "Clean body shot with B on the wall."
    },
    "b": {
      "task": "Stay off the wall. If trapped, strike and exit on an angle.",
      "constraints": "Punches and kicks to the body. Stay inside the tape.",
      "win": "Strike, then exit along the wall into open space."
    },
    "rules": [
      "Body, shoulders and legs only. No head contact.",
      "A's strikes only count near the wall. B's count anywhere.",
      "Kicks at about 30% power.",
      "Stepping outside the tape gives a point to the other player."
    ],
    "scoring": "A: body shot with B on the wall = 1. B: clean counter = 1, strike and angle exit into open space = 2.",
    "reset": "Back to the middle after B exits or after a point.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "On the wall, the next problem is the clinch and the takedown. Progress to Hot Wall, where both are live.",
    "variations": [
      "A can't strike until B touches the wall: footwork only.",
      "Start B near a corner.",
      "Takedown threat: A scores 2 for touching both of B's hips near the wall."
    ],
    "coachNotes": "Don't teach cutting off. Chasing straight doesn't score, so A starts stepping across to close lanes. B finds that running along the wall loses and that a strike opens the exit. Ask A: 'Where did they get out?'",
    "keyBehaviours": [
      "Cutting angles instead of chasing",
      "Lateral steps that close lanes",
      "Striking to open an exit",
      "Pivots and angle exits off the wall",
      "Knowing where the wall is"
    ]
  },
  {
    "slug": "recover-and-return",
    "name": "Recover & Return",
    "discipline": "striking",
    "level": "intermediate",
    "core": [
      "evade",
      "block",
      "clinch"
    ],
    "weapons": [
      "punches",
      "kicks",
      "clinch"
    ],
    "tags": [
      "composure",
      "recovery",
      "defense",
      "counters"
    ],
    "skills": [
      "recover-reset",
      "composure",
      "def-evade"
    ],
    "alsoTrains": [
      "def-block",
      "int-strike-to-clinch",
      "exits"
    ],
    "setup": "Mid range. Body-only striking.",
    "problem": "After you get hit, the next few seconds decide the exchange. Survive the follow-up and fire back instead of freezing.",
    "a": {
      "task": "Land a clean touch, then follow up in a 3-second window.",
      "constraints": "The follow-up is light punches to the body and shoulders. Volume, not power.",
      "win": "Two more clean touches in the window."
    },
    "b": {
      "task": "Survive the window and fire back.",
      "constraints": "Evade, cover, angle out, or tie up if you grapple. Stay in the area.",
      "win": "A clean return shot before the window closes."
    },
    "rules": [
      "Body-only punches and kicks. No head contact.",
      "Either player opens a window by landing a clean touch. The scorer counts the 3 seconds out loud.",
      "Follow-ups are light.",
      "Tie-ups only for players who grapple. Break and reset after 2 seconds."
    ],
    "scoring": "Opening touch = 1. Two clean follow-up touches = 1 more. Return shot inside the window = 2 to the defender.",
    "reset": "Play through every point.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "A hurt MMA fighter can cover, tie up or shoot. Progress by letting the defender escape the window with a two-hand hip touch, worth 2.",
    "variations": [
      "Start each window with the defender's back near the wall.",
      "The coach calls 'hit' on a random player to open the window.",
      "Layer Down by Three."
    ],
    "coachNotes": "This is a composure game. Expect freezing and turning away early on. Don't fix the guard. Let players find that moving, angling off and firing back beats shelling up. Keep the follow-ups light so the problem stays perception, not damage.",
    "keyBehaviours": [
      "Guard and stance back fast",
      "Moving off the line during the window",
      "Firing back instead of shelling",
      "Tying up when outgunned",
      "Steady breathing"
    ],
    "continuous": true
  },
  {
    "slug": "pocket-elbows",
    "name": "Pocket Elbows",
    "discipline": "striking",
    "level": "advanced",
    "core": [
      "elbows",
      "looping",
      "block"
    ],
    "weapons": [
      "elbows",
      "punches"
    ],
    "tags": [
      "close range",
      "Muay Thai",
      "touch only"
    ],
    "setup": "Very close range, head to head. Elbow pads are required.",
    "problem": "At close range, find lanes for short elbows to the shoulders and chest while keeping your own frame.",
    "a": {
      "task": "Touch B's shoulders or chest with a slow elbow.",
      "constraints": "Touch-only elbows, slow speed. Elbow pads.",
      "win": "Clean elbow touch."
    },
    "b": {
      "task": "Touch A's shoulders or chest with a slow elbow.",
      "constraints": "Touch-only elbows, slow speed. Elbow pads.",
      "win": "Clean elbow touch."
    },
    "rules": [
      "Touch only. Elbows never go to the head in this game.",
      "Shoulders and chest only.",
      "Short punches also allowed."
    ],
    "scoring": "One point per clean elbow touch.",
    "reset": "Play through every point.",
    "kneesElbows": {
      "status": "requires",
      "note": "Requires elbows. Skip this game if you don't train elbows. Old School Gypsy Boxing in the boxing draft covers the same close-range comfort with punches only."
    },
    "mmaLink": "Elbows show up in the clinch and against the cage. They also connect to ground and pound from guard.",
    "variations": [
      "Elbows only after a frame or hand fight.",
      "Add the clinch: elbows are only allowed as a tie breaks."
    ],
    "coachNotes": "Keep it slow and playful. The point is learning to see openings at close range, not impact.",
    "keyBehaviours": [
      "Comfort at close range",
      "Finding elbow lanes",
      "Frames",
      "Staying in the pocket"
    ],
    "skills": [
      "strike-elbow"
    ],
    "alsoTrains": [
      "hand-fight",
      "composure"
    ],
    "continuous": true
  },
  {
    "slug": "light-hands",
    "name": "Light Hands",
    "discipline": "striking",
    "level": "foundation",
    "layer": true,
    "core": [
      "straight",
      "looping",
      "kicks"
    ],
    "weapons": [
      "punches",
      "kicks"
    ],
    "tags": [
      "force regulation",
      "duty of care",
      "layerable"
    ],
    "skills": [
      "force-regulation"
    ],
    "alsoTrains": [
      "composure"
    ],
    "setup": "Layer onto any striking, clinch or ground game. Agree a contact level before the round, such as 'touch' or 'light body'.",
    "problem": "Score at the agreed contact level. The person receiving the touch decides whether it was right.",
    "a": {
      "task": "Score at the agreed level.",
      "constraints": "The base game's rules.",
      "win": "Touches your partner calls 'good'."
    },
    "b": {
      "task": "Call every touch you receive: 'good', 'light' or 'hard'.",
      "constraints": "Call quickly and honestly, and keep playing.",
      "win": "Same as A. You're scoring too."
    },
    "rules": [
      "Agree the contact level before each round.",
      "The receiver calls each touch: good, light or hard.",
      "Only 'good' touches score.",
      "No head contact, as in the base game.",
      "Anyone can call 'reset' and lower the level at any time."
    ],
    "scoring": "Good = base-game points. Light = 0. Hard = 1 to the receiver.",
    "reset": "As in the base game.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Dialing force up and down is what makes MMA sparring sustainable and keeps training partners around. It matters most where it's hardest: ground strikes and strikes on the wall.",
    "variations": [
      "The coach changes the level mid-round: 'touch', 'light body', 'firm body'.",
      "Very different sizes: the bigger player plays one level lower.",
      "Layer onto Palms Down for ground touches."
    ],
    "coachNotes": "Treat force as a skill, not just a rule. Early calls will be awkward, so praise honest ones. If a player keeps collecting 'hard' calls, slow the game down before you talk to them.",
    "keyBehaviours": [
      "Consistent contact",
      "Contact that drops when the partner is in a bad spot",
      "Honest, quick calls",
      "Speed kept while force drops"
    ]
  },
  {
    "slug": "tempo-thief",
    "name": "Tempo Thief",
    "discipline": "striking",
    "level": "intermediate",
    "layer": true,
    "core": [
      "straight",
      "looping",
      "kicks"
    ],
    "weapons": [
      "punches",
      "kicks"
    ],
    "tags": [
      "rhythm",
      "timing",
      "feints",
      "layerable"
    ],
    "skills": [
      "rhythm-timing",
      "hard-to-read",
      "feints"
    ],
    "alsoTrains": [
      "counter",
      "reading"
    ],
    "setup": "Layer onto any striking or MMA game.",
    "problem": "A predictable rhythm is easy to time. Score by breaking yours, and punish a partner who keeps theirs.",
    "a": {
      "task": "Score off a rhythm change: a pause, a half-beat, a speed change, or a feint into the real thing.",
      "constraints": "The base game's weapons and targets.",
      "win": "A score that came off a rhythm change."
    },
    "b": {
      "task": "Time a partner who falls into a beat.",
      "constraints": "The base game's rules.",
      "win": "A counter landed on their repeated beat."
    },
    "rules": [
      "Inherit weapons, targets and contact from the base game. No head contact.",
      "Both players play both roles at once.",
      "The scorer calls a rhythm-change score. Keep it honest."
    ],
    "scoring": "Base-game points. A score off a rhythm change counts double. A counter timed on a partner's repeated beat counts double.",
    "reset": "As in the base game.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "A level change thrown on the beat gets sprawled on. Break rhythm before shots as well as strikes.",
    "variations": [
      "The coach claps a steady beat for 30 seconds, then stops. Players have to break away from it.",
      "Only changes of speed count, not pauses.",
      "Combine with Make 'Em Bite."
    ],
    "coachNotes": "Don't define rhythm for them. Players will notice that a steady bounce or a repeated jab gives the partner something to time. Ask: 'When did they time you? What were you doing just before?'",
    "keyBehaviours": [
      "Pauses and half-beats",
      "Speed changes inside an exchange",
      "Counters timed on a partner's pattern",
      "Movement that's harder to read"
    ]
  },
  {
    "slug": "off-the-wall",
    "name": "Off the Wall",
    "discipline": "grappling",
    "level": "foundation",
    "core": [
      "clinch",
      "takedowns"
    ],
    "weapons": [
      "clinch",
      "takedowns"
    ],
    "tags": [
      "cage",
      "wall wrestling",
      "underhooks"
    ],
    "attribution": "Inspired by Off the Wall (Ecological Boxing Games draft), taken into the clinch.",
    "setup": "B stands with their back to the wall (or cage). A is chest to chest in a neutral clinch.",
    "problem": "B wants to get off the wall and back to the center. A wants to keep B pinned there.",
    "a": {
      "task": "Keep B pinned on the wall.",
      "constraints": "No takedowns in the base game.",
      "win": "Every 10 seconds B stays pinned."
    },
    "b": {
      "task": "Get your back off the wall and turn A, or walk out to the center.",
      "constraints": "No strikes.",
      "win": "Back clear of the wall by two steps, or A turned onto the wall."
    },
    "rules": [
      "No strikes.",
      "No takedowns at foundation level.",
      "Play is continuous. A point doesn't stop play. If B turns A onto the wall, keep going with roles swapped. If B walks out to the center, restart on the wall.",
      "Rounds of 2 to 3 minutes. Switch who starts on the wall each round."
    ],
    "scoring": "A: 1 for every 10 seconds B stays pinned. B: 2 for walking out two steps, 3 for turning A onto the wall.",
    "reset": "Only a walk-out sends you back to the start.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "This is where MMA fights are won and lost. Next, add strikes to the body for the player on top and takedowns for both.",
    "variations": [
      "Allow controlled takedowns (wrestlers and judoka only at first).",
      "Knees players: A can land controlled knees to the thigh.",
      "B starts with one underhook."
    ],
    "coachNotes": "Underhooks, hip position and head position will show up on their own. Don't name them until players have found them.",
    "keyBehaviours": [
      "Underhook battles",
      "Turning off the wall",
      "Head position",
      "Hip-to-hip connection"
    ],
    "skills": [
      "clinch-cage-attack",
      "clinch-cage-escape",
      "clinch-underhooks"
    ],
    "alsoTrains": [
      "clinch-inside-position",
      "cage-awareness",
      "base-posture",
      "off-balance"
    ],
    "continuous": true
  },
  {
    "slug": "level-change-tag",
    "name": "Level Change Tag",
    "discipline": "grappling",
    "level": "foundation",
    "core": [
      "takedowns",
      "evade"
    ],
    "weapons": [
      "takedowns"
    ],
    "tags": [
      "shots",
      "sprawl",
      "entries"
    ],
    "setup": "Neutral standing range, a step outside touching distance.",
    "problem": "A tries to get both hands behind B's knees. B defends with frames, sprawls and angles, and can score by tapping A's back.",
    "a": {
      "task": "Get both hands behind both of B's knees.",
      "constraints": "No pulling, no completed takedowns.",
      "win": "Two-hand knee touch."
    },
    "b": {
      "task": "Keep A's hands off your knees. Sprawl or angle off.",
      "constraints": "You may push the head and shoulders. No strikes.",
      "win": "Tap A's back after stopping a shot."
    },
    "rules": [
      "No strikes.",
      "No head contact.",
      "Stop when there's a touch or a back tap."
    ],
    "scoring": "A: knee touch = 1. B: back tap = 1.",
    "reset": "After each point.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Without strikes, shots are easy to see. Add the body-strike threat (Sniper with a Shot) to make it real.",
    "variations": [
      "A can only shoot after a hand fight touch.",
      "Live single or double finish for wrestlers.",
      "Add the wall behind B."
    ],
    "coachNotes": "Let the level change, the step in and the sprawl come out of the task. Shooting from too far away gets punished by the game, so you don't need to say it.",
    "keyBehaviours": [
      "Level change",
      "Closing the distance",
      "Sprawling",
      "Head and hip frames"
    ],
    "skills": [
      "td-level-change",
      "tdd-sprawl",
      "tdd-frames"
    ],
    "alsoTrains": [
      "td-shot",
      "range",
      "entries"
    ]
  },
  {
    "slug": "hand-fight-tag",
    "name": "Hand Fight Tag",
    "discipline": "grappling",
    "level": "foundation",
    "core": [
      "clinch"
    ],
    "weapons": [
      "clinch"
    ],
    "tags": [
      "hand fighting",
      "ties",
      "off-balancing",
      "no takedowns"
    ],
    "skills": [
      "hand-fight",
      "clinch-inside-position",
      "off-balance"
    ],
    "alsoTrains": [
      "base-posture",
      "reading",
      "force-regulation"
    ],
    "setup": "Standing, a step outside arm's reach, on mats. Both players play both roles at once.",
    "problem": "Win the hands. Get to your partner's body, or control their arms, before they control yours.",
    "a": {
      "task": "Touch B's far hip, control a wrist, or make B step.",
      "constraints": "No takedowns. No strikes.",
      "win": "Any of the three scores."
    },
    "b": {
      "task": "Same as A.",
      "constraints": "Same as A.",
      "win": "Any of the three scores."
    },
    "rules": [
      "No takedowns, no strikes.",
      "Snaps and pulls go through the arms and collar tie. Never yank the neck.",
      "Hands off the face."
    ],
    "scoring": "Touch the far hip (the hip on the side away from you) = 1. Hold inside wrist control or a two-on-one for 2 seconds = 1. Snap or pull your partner so they step or post a hand = 1.",
    "reset": "Step back to arm's length after each point.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Every tie, shot and clinch entry starts with the hands. Next, start from striking range so the hand fight has to happen through punches (see Strike to Clinch).",
    "variations": [
      "Easier: wrists only. No hip touches, so the whole round is the arm battle.",
      "Far-hip touch worth 2, to pull players in close.",
      "Harder: a hip touch with both hands counts as a takedown entry and scores 3.",
      "Add the wall behind one player."
    ],
    "coachNotes": "The far hip can only be reached by getting past the arms, so players will start clearing hands, pummeling and changing angles without being told to. Don't name the grips. If one player just stands with arms out, the snap score punishes them.",
    "keyBehaviours": [
      "Clearing and pummeling hands",
      "Inside position on the wrists",
      "Changing angle to reach the far hip",
      "Staying balanced when snapped",
      "Hands that keep moving"
    ],
    "continuous": true
  },
  {
    "slug": "underhook-wars",
    "name": "Underhook Wars",
    "discipline": "grappling",
    "level": "foundation",
    "core": [
      "clinch"
    ],
    "weapons": [
      "clinch"
    ],
    "tags": [
      "underhooks",
      "overhooks",
      "posture",
      "no takedowns"
    ],
    "skills": [
      "clinch-underhooks",
      "clinch-overhook",
      "clinch-posture",
      "off-balance"
    ],
    "alsoTrains": [
      "clinch-inside-position",
      "base-posture",
      "int-clinch-exit"
    ],
    "setup": "Chest to chest in open space, on mats. A has one underhook. B has the overhook on the same arm. Switch sides every round.",
    "problem": "A uses the underhook to turn B or get behind. B uses the overhook to stop it and get free.",
    "a": {
      "task": "Turn B or take the back.",
      "constraints": "No takedowns. Keep the underhook or win a new one.",
      "win": "Your chest on B's side or back for 2 seconds."
    },
    "b": {
      "task": "Off-balance A with the overhook, or break away.",
      "constraints": "No takedowns. No throws.",
      "win": "A posts a hand or drops a knee, or you're free at arm's length, facing A."
    },
    "rules": [
      "No takedowns, no throws, no strikes.",
      "Pummeling is allowed. If B wins an underhook, B plays A's role until the reset.",
      "Overhook pressure goes down and across the arm, not up against the elbow joint.",
      "Play is continuous. A point doesn't stop play. After a point, keep pummeling from wherever you are. If someone breaks away, step back in to the starting grips.",
      "Rounds of 2 to 3 minutes. Switch sides each round."
    ],
    "scoring": "A: chest on side = 1, both hands locked around B from behind = 2. B: makes A post or kneel = 1, breaks away clean = 1.",
    "reset": "Only a clean break sends you back to the starting grips.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "The underhook gets you off the cage and to the back. The overhook stops takedowns and frees a hand to strike in MMA. Take this to the wall with Off the Wall, then Hot Wall.",
    "variations": [
      "Start with no grips. First underhook scores 1.",
      "B scores 2 for breaking away with a body touch on the exit (see Break & Hit).",
      "Progression for wrestlers and judoka: allow controlled trips from the underhook or overhook. No lifts."
    ],
    "coachNotes": "Posture decides this game. The player whose hips stay under their shoulders wins most exchanges, and players work that out quickly. Ask: 'Where was your head when you got turned?'",
    "keyBehaviours": [
      "Lifting and turning with the underhook",
      "Head position on the underhook side",
      "Overhook used to angle away",
      "Hips staying under the shoulders",
      "Pummeling to re-win the underhook"
    ],
    "continuous": true
  },
  {
    "slug": "shot-clock",
    "name": "Shot Clock",
    "discipline": "grappling",
    "level": "foundation",
    "core": [
      "takedowns"
    ],
    "weapons": [
      "takedowns"
    ],
    "tags": [
      "shots",
      "sprawl",
      "chain wrestling",
      "level change"
    ],
    "skills": [
      "td-shot",
      "td-level-change",
      "chain-wrestling",
      "tdd-sprawl"
    ],
    "alsoTrains": [
      "tdd-frames",
      "entries",
      "range",
      "reading"
    ],
    "setup": "Open stance, a step outside touching distance, on mats. A shoots, B defends. Switch every round.",
    "problem": "A gets one shot per exchange, with one follow-up. B has to keep defending after the first sprawl.",
    "a": {
      "task": "Shoot, and if you're stopped, attack again within 3 seconds.",
      "constraints": "One shot plus one follow-up per exchange. Head up and to the side.",
      "win": "A locked grip on the leg or legs, driving B's hips back a step."
    },
    "b": {
      "task": "Stop the shot, then stop the next one.",
      "constraints": "Frames, sprawls and angles. No guillotines. No strikes.",
      "win": "Both attacks stopped and you're back in stance."
    },
    "rules": [
      "Mats only.",
      "A score is a locked grip with A's head up and B driven back a step. Stop there. Nobody gets thrown in the base game.",
      "The follow-up must start within 3 seconds of the first attack being stopped.",
      "No strikes, no submissions."
    ],
    "scoring": "A: first-shot score = 1, follow-up score = 2. B: both attacks stopped = 1.",
    "reset": "After each exchange.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "In MMA, the first shot often fails and the follow-up lands. Next, the shot has to come through strikes (see Punch to Shot) and a bad head position gets punished (see Guillotine Tax).",
    "variations": [
      "Wrestlers and judoka only: live finish to the mat, under control, no slams.",
      "Follow-up worth 3 when it's a different attack (single after a double, or the other leg).",
      "B can tap A's back after a stuffed shot to score 2 (as in Level Change Tag).",
      "Add the wall behind B."
    ],
    "coachNotes": "The 3-second follow-up stops both players from treating the sprawl as the end. Shooters learn to shoot from closer and to stay on the legs. Defenders learn to recover stance fast. Let shooting from too far fail on its own.",
    "keyBehaviours": [
      "Shooting from inside range",
      "Staying attached after the first attack is stopped",
      "Changing attack on the follow-up",
      "Sprawling and getting back to stance",
      "Head up and to the side on the shot"
    ]
  },
  {
    "slug": "scramble-starts",
    "name": "Scramble Starts",
    "discipline": "grappling",
    "level": "foundation",
    "core": [
      "takedowns",
      "ground control"
    ],
    "weapons": [
      "takedowns",
      "ground control"
    ],
    "tags": [
      "scrambles",
      "get-ups",
      "random starts",
      "no strikes"
    ],
    "skills": [
      "scramble",
      "getup-open",
      "gnp-ride",
      "base-posture"
    ],
    "alsoTrains": [
      "phase-transitions",
      "composure",
      "mat-return",
      "gnp-one-hand-free"
    ],
    "setup": "Open mat. The coach calls a half-finished start each round: sprawled on a turtle, single leg held on the mat, both on knees, one player half up. Players don't know the start until it's called.",
    "problem": "The position isn't settled yet. Be the first to end up on top with a hand free, or on your feet and away.",
    "a": {
      "task": "Get on top with a hand free, or get up and away.",
      "constraints": "No strikes. No submissions.",
      "win": "Hand free on top for 3 seconds, or standing at arm's length."
    },
    "b": {
      "task": "Same as A.",
      "constraints": "Same as A.",
      "win": "Same as A."
    },
    "rules": [
      "No strikes, no submissions.",
      "No cranking the neck from a front headlock.",
      "No slams. If a player is lifted, put them down.",
      "First player to a win condition scores. Both players can win."
    ],
    "scoring": "Hand free on top for 3 seconds = 2. Standing and separated = 1.",
    "reset": "After a score, or at 30 seconds. The coach calls a new start.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "MMA scrambles are where a takedown becomes a back take, or a bad position becomes a get-up. Add palm touches for the top player to make the hand-free score feel like ground and pound.",
    "variations": [
      "Let players draw start cards so the coach isn't the bottleneck.",
      "Standing and separated worth 2 when your partner is a strong top player.",
      "Harder: top scores with open-palm touches to the shoulders and chest (see Palms Down).",
      "Add the wall behind one player."
    ],
    "coachNotes": "Random starts are the point: no two scrambles look the same, so players can't rehearse an answer. Watch for who moves first. Speed of decision usually beats strength here.",
    "keyBehaviours": [
      "Moving first",
      "Getting the hips under you before the hands",
      "Choosing between top and standing",
      "Free hand coming up as soon as top is won",
      "Base that holds when the partner bucks"
    ]
  },
  {
    "slug": "lock-it-up",
    "name": "Lock It Up",
    "discipline": "grappling",
    "level": "foundation",
    "core": [
      "clinch",
      "takedowns"
    ],
    "weapons": [
      "clinch",
      "takedowns"
    ],
    "tags": [
      "bodylock",
      "rear bodylock",
      "hip position",
      "ties",
      "no finishes"
    ],
    "skills": [
      "td-bodylock",
      "clinch-underhooks",
      "tdd-hips",
      "tdd-frames"
    ],
    "alsoTrains": [
      "hand-fight",
      "clinch-inside-position",
      "clinch-overhook",
      "clinch-posture",
      "chain-wrestling"
    ],
    "setup": "Standing in open space, on mats. Start each exchange from a tie: A picks one of collar tie, wrist control, two-on-one or one underhook. Use a different start each time. Switch roles every round.",
    "problem": "A wants to lock both hands around B's body with hips in close. B wants to keep the hips away and get back to space.",
    "a": {
      "task": "Get to B's body and lock your hands, front or rear, with your hips against B's.",
      "constraints": "No takedowns, trips or lifts. You don't need to finish. The lock is the point.",
      "win": "Hands locked around B's body and your hips touching B's, held for 2 seconds."
    },
    "b": {
      "task": "Keep your hips out of reach. Frame, whizzer, pummel or turn to face, then break back to space.",
      "constraints": "No takedowns, trips or lifts. Don't lock your own hands around A.",
      "win": "Free at arm's length and facing A, or A's lock broken before it's held for 2 seconds."
    },
    "rules": [
      "No takedowns, no trips, no lifts, no slams. Nobody goes to the mat.",
      "No strikes.",
      "The lock goes around the body, below the armpits. One of B's arms may be trapped inside it. Never lock around the neck.",
      "Lock and hold. Don't crush the ribs.",
      "Hips in means A's hip touches B's hip or thigh. If there's a gap, it's not a score yet.",
      "Play is continuous. After A scores, A opens the hands, both step back to a new tie and go again straight away. No clock stop.",
      "If B breaks to arm's length, B scores and both step back in to a new tie.",
      "Rounds of 2 to 3 minutes, 1 minute rest. Switch roles each round."
    ],
    "scoring": "A: front bodylock with hips in, held 2 seconds = 1. Rear bodylock with hips in, held 2 seconds = 2. B: break back to arm's length, facing A = 1. Break A's locked hands before the 2 seconds = 1.",
    "reset": "After every score, step back to a new tie. Change the starting tie each time.",
    "continuous": true,
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "In MMA the bodylock is one of the safer ways to get someone down: your head is tucked, not out in front for a guillotine, and you're not shooting from range into strikes. Getting the lock with hips in is the hard part. Finish it later in Bodylock Battle, then on the fence in Finish on the Fence.",
    "variations": [
      "Easier: B plays at half resistance, or A starts with both underhooks.",
      "Easier: A scores for hands locked with any hip contact. No hold time.",
      "Harder: both players can attack. First to lock with hips in scores. Defend first, then attack.",
      "Harder: play with B's back near the wall.",
      "Harder: once locked, A scores 1 more for making B step or hop. Still no finishes.",
      "Harder: start at striking range with light touches to the body. No head contact. A has to get to a tie first (see Strike to Clinch)."
    ],
    "coachNotes": "Don't show the bodylock. The hips-in rule does the coaching: A soon finds that locking hands with the hips far away doesn't score, and that going behind is worth more. B learns hips back, frames and the whizzer because those deny the score. Changing the starting tie each time stops A repeating one entry. Ask A: 'What did B do just before you got to the body?' Ask B: 'When did your hips get caught?' Pair by size.",
    "keyBehaviours": [
      "Using the tie to move B's head or arm before going to the body",
      "Stepping the hips in before locking the hands",
      "Circling behind when B squares up or overcommits",
      "B sinking the hips back and framing on the hips or biceps",
      "B whizzering and turning to face before the lock closes",
      "Re-pummeling to a new underhook after a failed entry"
    ]
  },
  {
    "slug": "bodylock-battle",
    "name": "Bodylock Battle",
    "discipline": "grappling",
    "level": "intermediate",
    "core": [
      "clinch",
      "takedowns"
    ],
    "weapons": [
      "clinch",
      "takedowns"
    ],
    "tags": [
      "bodylock",
      "trips",
      "hip defense",
      "controlled finishes"
    ],
    "skills": [
      "td-bodylock",
      "td-trips",
      "tdd-hips"
    ],
    "alsoTrains": [
      "clinch-overhook",
      "off-balance",
      "base-posture",
      "clinch-posture"
    ],
    "setup": "Open mat with plenty of space. A starts with hands locked around B's waist, chest to chest. B has one overhook.",
    "problem": "A has the bodylock and wants B on the mat. B wants out of the lock, or square in front of A.",
    "a": {
      "task": "Take B to the mat.",
      "constraints": "Trips, off-balances and sit-downs only. No lifting both of B's feet.",
      "win": "B's knee, hip or back touches the mat."
    },
    "b": {
      "task": "Break the lock, get a whizzer, or turn to face A.",
      "constraints": "No strikes. No throws.",
      "win": "Lock broken, or you're facing A with your hips out of reach."
    },
    "rules": [
      "Mats only. Clear space around each pair.",
      "Controlled finishes: A keeps the lock and goes down with B. No slams, no dropping your weight on a partner's knee.",
      "No lifting both of B's feet off the mat in the base game.",
      "No strikes."
    ],
    "scoring": "A: B touches a knee = 1, B's hip or back on the mat = 2. B: lock broken = 1, whizzer that makes A post = 1, turned to face = 1.",
    "reset": "After each score, or at 30 seconds.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "The bodylock is the safest takedown in MMA: there's no head to guillotine and nothing to punch. Take it to the fence with Finish on the Fence.",
    "variations": [
      "Easier: a scores for making B step or hop. No finishes.",
      "Wrestlers and judoka only: allow lifts and mat returns, finished under control with no slams.",
      "Start with the lock on B's back (rear bodylock).",
      "B scores 2 for breaking the lock and landing a body touch on the way out."
    ],
    "coachNotes": "Don't show a trip. Weight on one leg is what makes a trip possible, so B's movement will teach A when to attack. B will find hip position and hand fighting at the lock because that's what scores. Pair by size and experience.",
    "keyBehaviours": [
      "Off-balancing before the trip",
      "Attacking the leg that carries the weight",
      "Hips back and away to defend",
      "Prying the hands at the lock",
      "Chaining a second trip when the first is blocked"
    ]
  },
  {
    "slug": "finish-on-the-fence",
    "name": "Finish on the Fence",
    "discipline": "grappling",
    "level": "intermediate",
    "core": [
      "clinch",
      "takedowns"
    ],
    "weapons": [
      "clinch",
      "takedowns"
    ],
    "tags": [
      "cage",
      "wall wrestling",
      "single leg",
      "chain wrestling",
      "controlled finishes"
    ],
    "skills": [
      "td-cage-finish",
      "tdd-hips",
      "chain-wrestling",
      "clinch-cage-attack"
    ],
    "alsoTrains": [
      "clinch-overhook",
      "td-trips",
      "td-bodylock",
      "getup-wall",
      "cage-awareness"
    ],
    "setup": "B has their back on the wall or cage, with mats underneath. A starts with either a single leg or a bodylock (A chooses each round, and B doesn't know which until the start).",
    "problem": "B uses the wall to stay standing. A has to keep attacking until B goes down.",
    "a": {
      "task": "Finish B to the mat.",
      "constraints": "Controlled finishes. No lifting both feet. Switch attacks as often as you like.",
      "win": "B's hip or back on the mat."
    },
    "b": {
      "task": "Use the wall to stay up. Free the leg or turn off the wall.",
      "constraints": "No strikes. No guillotines.",
      "win": "Leg freed and both feet down, or your back off the wall."
    },
    "rules": [
      "Mats under the wall. No slams, no driving a partner's head into the wall.",
      "A keeps hold and follows B down. No dropping your weight onto B's knees.",
      "No lifting both of B's feet off the mat in the base game.",
      "No strikes, no submissions."
    ],
    "scoring": "A: finish = 2. A finish off a second or third attack = 3. B: leg freed = 1, turned off the wall = 2.",
    "reset": "After each score, or at 40 seconds.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "In MMA, the wall keeps people standing who would be on the mat in open space. Next, add body strikes for both players (see Hot Wall).",
    "variations": [
      "Easier: a scores for making B's hips leave the wall or B's knee touch.",
      "Wrestlers and judoka only: allow lifts and mat returns, finished under control.",
      "B can land body touches with the free hand. A must finish within 20 seconds.",
      "B starts with an overhook or whizzer already in."
    ],
    "coachNotes": "The double score for a second attack is the whole game. Most players stall on their first grip. Once the chain pays more, they start switching from single to double, single to bodylock, or to a trip. Ask B: 'What did the wall let you do?'",
    "keyBehaviours": [
      "Pulling the hips off the wall before finishing",
      "Switching attacks when one stalls",
      "Head position on the wall side",
      "B using the wall to post and stand",
      "B's whizzer and hip turn"
    ]
  },
  {
    "slug": "stand-and-return",
    "name": "Stand & Return",
    "discipline": "grappling",
    "level": "intermediate",
    "core": [
      "takedowns",
      "ground control"
    ],
    "weapons": [
      "takedowns",
      "ground control"
    ],
    "tags": [
      "get-ups",
      "mat returns",
      "back takes",
      "open mat"
    ],
    "skills": [
      "getup-open",
      "mat-return",
      "sub-back-take"
    ],
    "alsoTrains": [
      "gnp-turtle",
      "bottom-back-defense",
      "scramble",
      "base-posture"
    ],
    "setup": "Open mat, no wall. B starts seated or turtled. A starts behind or beside B with hands on B's hips or waist.",
    "problem": "B wants to stand up and get away. A wants to keep B down or take the back on the way up.",
    "a": {
      "task": "Bring B back down or take the back.",
      "constraints": "Trips and pull-downs only. No lifting both of B's feet. No strikes.",
      "win": "B back on the mat, or both hooks in."
    },
    "b": {
      "task": "Stand, face A, and separate.",
      "constraints": "No strikes, no submissions.",
      "win": "Standing at arm's length, facing A."
    },
    "rules": [
      "Mats only. No slams. Bring B down under control.",
      "No lifting both of B's feet off the mat in the base game.",
      "No strikes, no submissions."
    ],
    "scoring": "B: standing and separated = 2. A: B back on the mat = 1, back taken with both hooks = 2.",
    "reset": "After a score, or at 40 seconds.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "A get-up that gives up the back is worse than staying down. Next, add the wall (Get Up), or let A strike when B is up (Get Up Hot).",
    "variations": [
      "Wrestlers and judoka only: allow lifts and mat returns, finished under control.",
      "B starts on both knees with A holding a rear bodylock.",
      "A can land open-palm touches to the shoulders and ribs while B is still down.",
      "Back take worth 3 when it happens while B is getting up."
    ],
    "coachNotes": "Getting up and protecting the back pull against each other, which is what makes this game useful. Let B find hand fighting, posts and turning in. Don't teach a technical stand-up first.",
    "keyBehaviours": [
      "Fighting A's hands before standing",
      "Turning to face during the stand",
      "Building a base before rising",
      "A following the hips, not the shoulders",
      "Hooks going in as B rises"
    ]
  },
  {
    "slug": "guillotine-tax",
    "name": "Guillotine Tax",
    "discipline": "grappling",
    "level": "intermediate",
    "core": [
      "takedowns"
    ],
    "weapons": [
      "takedowns",
      "clinch"
    ],
    "tags": [
      "shots",
      "head position",
      "guillotine",
      "grip only"
    ],
    "skills": [
      "sub-guillotine",
      "td-shot"
    ],
    "alsoTrains": [
      "gnp-turtle",
      "td-level-change",
      "tdd-sprawl",
      "tdd-frames"
    ],
    "setup": "Open stance, a step outside touching distance, on mats. A shoots, B defends. Switch every round.",
    "problem": "A shot with the head down and in front gets punished. A has to finish with the head safe. B has to catch the head when it's there.",
    "a": {
      "task": "Shoot and score with your head in a safe position.",
      "constraints": "One shot per exchange.",
      "win": "A locked grip on the leg or legs, head up and to the side, driving B's hips back a step."
    },
    "b": {
      "task": "Catch the head as A shoots.",
      "constraints": "Grip only. Never squeeze or fall back.",
      "win": "Guillotine grip held for 3 seconds."
    },
    "rules": [
      "Grip only. B wraps the neck and holds. No squeezing, no arching, no pulling guard.",
      "A taps if it gets tight anyway, and B lets go at once.",
      "A score is a locked grip and B driven back a step. Stop there.",
      "Mats only. No strikes."
    ],
    "scoring": "A: score = 1. B: guillotine grip held 3 seconds = 2.",
    "reset": "After each exchange.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "The guillotine is one of the most common submissions in MMA, and it usually comes off a shot or a get-up. This MMA-specific case is covered here. For guillotine finishing and other submissions, see Slime Mold Grappling.",
    "variations": [
      "B can sprawl and score 1, or snap down into a front headlock for 1 (see Sprawl & Punish).",
      "Wrestlers and judoka only: A can finish to the mat under control.",
      "A must touch B's body with a strike before the shot.",
      "Experienced groups only: B can apply the guillotine slowly. A taps early."
    ],
    "coachNotes": "The tax does the coaching. Players who shoot with their head down and in front pay for it, and they start changing their own head position within a few rounds. Ask A: 'Where was your head when you got caught?' Watch the grip rule closely. Separate anyone who squeezes.",
    "keyBehaviours": [
      "Head up and to the side on the shot",
      "Shooting from closer",
      "B snapping as A's head drops",
      "A clearing B's arms before the shot",
      "Taps respected immediately"
    ]
  },
  {
    "slug": "get-up",
    "name": "Get Up",
    "discipline": "mma",
    "level": "foundation",
    "core": [
      "takedowns"
    ],
    "weapons": [
      "takedowns",
      "clinch"
    ],
    "tags": [
      "wall walk",
      "get-ups",
      "bottom"
    ],
    "setup": "B sits with their back against the wall. A is kneeling or standing in front, controlling.",
    "problem": "B wants to get back to the feet. A wants to keep B down.",
    "a": {
      "task": "Keep B's hips on the mat.",
      "constraints": "No submissions. No strikes.",
      "win": "Every 15 seconds B stays down."
    },
    "b": {
      "task": "Stand up and separate.",
      "constraints": "No submissions.",
      "win": "Standing with no lower-body grip from A."
    },
    "rules": [
      "No strikes, no submissions.",
      "Play is continuous. A point doesn't stop play. If B stands and separates, B scores and you restart with B sitting against the wall.",
      "Rounds of 2 to 3 minutes, then switch roles."
    ],
    "scoring": "A: 1 for every 15 seconds B stays down. B: 3 for standing up and separating.",
    "reset": "Restart only after B stands and separates.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Getting up off the cage is a core MMA skill that pure BJJ doesn't train. Next, let A use one-hand-free control (see One Hand Free).",
    "variations": [
      "Start in the open mat with no wall.",
      "A can touch B's shoulders to score a 'strike' (no impact).",
      "B starts with one underhook."
    ],
    "coachNotes": "Wall walks, underhooks and posting on a hand will show up on their own. Don't teach the wall walk first.",
    "keyBehaviours": [
      "Using the wall as a support",
      "Underhooks",
      "Building a base",
      "Hand fighting while getting up"
    ],
    "skills": [
      "getup-wall"
    ],
    "alsoTrains": [
      "mat-return",
      "hand-fight",
      "clinch-underhooks",
      "base-posture"
    ],
    "continuous": true
  },
  {
    "slug": "strike-to-clinch",
    "name": "Strike to Clinch",
    "discipline": "mma",
    "level": "foundation",
    "core": [
      "straight",
      "looping",
      "kicks",
      "clinch",
      "block"
    ],
    "weapons": [
      "punches",
      "kicks",
      "clinch"
    ],
    "tags": [
      "entries",
      "clinch entry",
      "hand fighting",
      "frames"
    ],
    "skills": [
      "int-strike-to-clinch",
      "entries",
      "hand-fight"
    ],
    "alsoTrains": [
      "def-block",
      "clinch-inside-position",
      "def-intercept",
      "range"
    ],
    "setup": "Neutral striking range. A enters, B defends. Switch every round.",
    "problem": "A has to get from striking range to a tie without getting hit on the way in. B wants to hit the entry or frame A off.",
    "a": {
      "task": "Get to a tie: collar tie, underhook or bodylock.",
      "constraints": "Strike to cover the entry if you like. No takedowns.",
      "win": "Tie held for 2 seconds with no body touch from B on the entry."
    },
    "b": {
      "task": "Hit the entry, or frame A out.",
      "constraints": "Body strikes only. No clinching back.",
      "win": "Clean body touch before A ties up, or A framed back to arm's length."
    },
    "rules": [
      "Body and leg targets only, light contact. No head contact.",
      "No takedowns.",
      "The exchange ends when A holds a tie for 2 seconds or B scores."
    ],
    "scoring": "A: tie held clean = 2, tie held after being touched = 1. B: body touch on the entry = 1, framed out = 1.",
    "reset": "After each exchange.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Clinching is how you close the distance on a longer striker, and how you survive being hurt. Next, add the exit (Break & Hit) or the wall (Hot Wall).",
    "variations": [
      "A must throw a strike before tying up.",
      "Easier: b only frames, no strikes.",
      "B can also tie up to stop A's entry, and scores 1 for the first tie.",
      "Start one step closer so the entry happens through the pocket."
    ],
    "coachNotes": "Entries that come in behind a strike, at an angle or off B's own punch will start to win. Don't teach a cover. Let B's touches show A where the entry was open.",
    "keyBehaviours": [
      "Entering behind a strike",
      "Hand fighting on the way in",
      "Tying up off B's punch",
      "B framing on the hips and biceps",
      "Entering on an angle"
    ]
  },
  {
    "slug": "sniper-with-shot",
    "name": "Sniper with a Shot",
    "discipline": "mma",
    "level": "intermediate",
    "core": [
      "straight",
      "looping",
      "evade"
    ],
    "weapons": [
      "punches",
      "kicks",
      "takedowns"
    ],
    "tags": [
      "entries",
      "exits",
      "takedown threat",
      "reading"
    ],
    "attribution": "Builds on Sniper (Ecological Boxing Games draft).",
    "setup": "Neutral range. A is the entering striker. B is the counter-striker who may also level change.",
    "problem": "A enters, scores and gets out. B reads the entry and either counters or changes level and touches A's hips. A can't just walk in.",
    "a": {
      "task": "Enter, score to the body, exit clean.",
      "constraints": "One entry per exchange.",
      "win": "Score and exit without being countered or touched at the hips."
    },
    "b": {
      "task": "Read the entry. Counter, or level change to touch both of A's hips.",
      "constraints": "Hip touch only, no actual takedown.",
      "win": "Clean counter, or a two-hand hip touch."
    },
    "rules": [
      "Body targets for strikes.",
      "No head contact.",
      "Hip touch stops the exchange and counts as a takedown entry."
    ],
    "scoring": "A: score + exit = 2. B: counter = 1, hip touch = 2.",
    "reset": "After each exchange.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "This is the core MMA striking problem: entries have to respect counters and takedowns at the same time.",
    "variations": [
      "For wrestlers: the hip touch becomes a live, controlled takedown.",
      "A can sprawl to cancel the hip touch and score 1.",
      "Put a wall behind A."
    ],
    "coachNotes": "Encourage A to be hard to read with rhythm changes and feints. Don't give B a script. Their job is to pick up what A shows them and act on it.",
    "keyBehaviours": [
      "Entries that respect the shot",
      "Exits on an angle",
      "Level change timing on entries",
      "Being hard to read"
    ],
    "skills": [
      "entries",
      "exits",
      "strike-td-aware"
    ],
    "alsoTrains": [
      "td-level-change",
      "reading",
      "hard-to-read",
      "counter",
      "angles",
      "phase-transitions"
    ]
  },
  {
    "slug": "sprawl-and-punish",
    "name": "Sprawl & Punish",
    "discipline": "mma",
    "level": "intermediate",
    "core": [
      "takedowns",
      "ground control",
      "straight"
    ],
    "weapons": [
      "punches",
      "takedowns",
      "ground strikes"
    ],
    "tags": [
      "sprawl",
      "front headlock",
      "disengaging",
      "scrambles"
    ],
    "skills": [
      "int-sprawl-strike",
      "tdd-sprawl",
      "gnp-turtle",
      "scramble"
    ],
    "alsoTrains": [
      "sub-guillotine",
      "exits",
      "recover-reset",
      "getup-open"
    ],
    "setup": "Open stance, a step outside touching distance, on mats. A shoots, B sprawls. Switch every round.",
    "problem": "B has stopped the shot. Now B has to choose: get back to striking range and land something, or hold A down in a front headlock.",
    "a": {
      "task": "Get back to stance, or shoot again.",
      "constraints": "No strikes. Shoot at 50% intensity.",
      "win": "Back in stance at arm's length, or a second shot that reaches the hips."
    },
    "b": {
      "task": "Sprawl, then disengage with a body touch, or hold a front headlock with a hand free.",
      "constraints": "Palm touches only on the mat. No neck cranks.",
      "win": "Exit to range with a body touch, or 3 seconds in front headlock with a hand free."
    },
    "rules": [
      "Mats only. A shoots at 50% intensity so B can sprawl safely.",
      "B's strikes: one body touch on the exit, or open-palm touches to the shoulders and ribs from the front headlock.",
      "No neck cranks, no submissions in the base game.",
      "No head contact."
    ],
    "scoring": "B: disengage plus body touch = 1, front headlock with a hand free for 3 seconds = 2. A: back to stance = 1, re-shot reaching the hips = 2.",
    "reset": "After each score, or 15 seconds after the sprawl.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Stuffing the shot is half the job in MMA. What you do in the next two seconds decides whether you're striking again, on top, or back underneath.",
    "variations": [
      "Guillotine variant: B scores 2 for a guillotine grip held 3 seconds. Grip only, no squeeze (see Guillotine Tax).",
      "A can strike to the body before shooting.",
      "Start from the sprawl already set.",
      "Add the wall behind B."
    ],
    "coachNotes": "The two scores pull B in different directions on purpose. Disengaging pays less but is safer. The headlock pays more but A can re-shoot from it. Ask B: 'What told you to stay or go?'",
    "keyBehaviours": [
      "Choosing between staying and leaving",
      "Hand coming free on the front headlock",
      "Exits on an angle, not straight back",
      "A recovering stance quickly",
      "Re-shots as B stands up"
    ]
  },
  {
    "slug": "land-and-lock",
    "name": "Land and Lock",
    "discipline": "mma",
    "level": "intermediate",
    "core": [
      "takedowns",
      "ground control"
    ],
    "weapons": [
      "takedowns",
      "ground strikes"
    ],
    "tags": [
      "takedown to control",
      "hand free",
      "palm touch",
      "controlled finishes"
    ],
    "skills": [
      "int-td-to-control",
      "gnp-targets"
    ],
    "alsoTrains": [
      "gnp-one-hand-free",
      "scramble",
      "getup-open",
      "gnp-ride"
    ],
    "setup": "Open mat. A starts with a locked takedown grip: a double leg, a single leg or a bodylock (A chooses). B resists the takedown at 50%.",
    "problem": "The takedown only counts if A can hit straight after landing. B wants to scramble up before A settles.",
    "a": {
      "task": "Finish the takedown, then land a palm touch with a hand free.",
      "constraints": "Controlled finish. Palm touches only.",
      "win": "Palm touch with a hand free within 3 seconds of landing."
    },
    "b": {
      "task": "Scramble to your feet or block the free hand.",
      "constraints": "No strikes, no submissions.",
      "win": "Standing, or 3 seconds pass with no palm touch."
    },
    "rules": [
      "Mats only. A keeps hold and goes down with B. No slams, no lifting both feet in the base game.",
      "B resists the takedown at 50%, then fights fully once on the mat.",
      "Palm touches to the chest and shoulders only, no force.",
      "No head contact."
    ],
    "scoring": "A: palm touch within 3 seconds of landing = 2. B: standing = 2, the 3 seconds run out = 1.",
    "reset": "After each score.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "In MMA, a takedown is only worth what you do in the first seconds after it. This game joins the takedown to the ground and pound.",
    "variations": [
      "Wrestlers and judoka only: start from open stance with a live takedown.",
      "A must hold the hand-free position for 3 more seconds after the touch.",
      "Add the wall: B lands near the cage and can wall-walk.",
      "Harder: controlled body shots to a pad held on B's chest instead of palm touches."
    ],
    "coachNotes": "Players finish takedowns with both arms wrapped. The 3-second window makes them land already thinking about freeing a hand. Ask: 'Where did you land, and where did your hands go?'",
    "keyBehaviours": [
      "Landing in a position that frees a hand",
      "Hips heavy as soon as B lands",
      "B moving straight away instead of settling",
      "Free hand coming up early",
      "Choosing where to land"
    ]
  },
  {
    "slug": "punch-to-shot",
    "name": "Punch to Shot",
    "discipline": "mma",
    "level": "intermediate",
    "core": [
      "straight",
      "looping",
      "kicks",
      "takedowns"
    ],
    "weapons": [
      "punches",
      "kicks",
      "takedowns"
    ],
    "tags": [
      "level change",
      "setups",
      "takedown threat",
      "hidden shots"
    ],
    "skills": [
      "int-strike-to-td",
      "combo-flow",
      "strike-td-aware",
      "hard-to-read"
    ],
    "alsoTrains": [
      "strike-level-mix",
      "td-level-change",
      "tdd-sprawl",
      "feints"
    ],
    "setup": "Neutral striking range, on mats. A attacks with strikes and shots. B defends both and counters. Switch every round.",
    "problem": "A shot with no setup is easy to see. A has to make B deal with a strike first, then change levels into the opening.",
    "a": {
      "task": "Strike, then shoot into the reaction.",
      "constraints": "A shot only counts if B had to deal with a strike just before it.",
      "win": "A two-hand hip touch after a strike B reacted to."
    },
    "b": {
      "task": "Defend strikes and shots from the same stance.",
      "constraints": "Body strikes only.",
      "win": "A counter, or a shot stopped with a sprawl or frame."
    },
    "rules": [
      "Body and leg targets only, light contact. No head contact.",
      "A hip touch (both hands on B's hips or behind the knees) ends the exchange. No finishes in the base game.",
      "B calls whether the strike drew a reaction. A strike B ignored doesn't set up the shot.",
      "A shot with no strike before it is a point for B."
    ],
    "scoring": "A: body strike landed = 1, hip touch after a strike B reacted to = 2. B: counter = 1, shot stopped = 1, unset-up shot = 1.",
    "reset": "After a hip touch or a stopped shot.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "This is the striker-wrestler problem from both sides. A learns to hide the shot behind strikes. B learns to defend strikes without squaring up or standing tall.",
    "variations": [
      "Wrestlers and judoka only: live shot with a controlled finish to the mat.",
      "A must use a different strike before each shot.",
      "B can counter the level change with a body touch for 2.",
      "Add the Tempo Thief layer."
    ],
    "coachNotes": "Let B call the reaction honestly, and A will soon learn which strikes make B cover or move. Look for A's strikes starting to look like shots, and shots starting to look like strikes.",
    "keyBehaviours": [
      "Shooting as B covers or leans back",
      "Strikes and shots starting from the same stance",
      "Body shots used to bring B's hands down",
      "B sprawling without losing the guard",
      "Different setups each time"
    ]
  },
  {
    "slug": "break-and-hit",
    "name": "Break & Hit",
    "discipline": "mma",
    "level": "intermediate",
    "core": [
      "straight",
      "looping",
      "kicks",
      "clinch"
    ],
    "weapons": [
      "punches",
      "kicks",
      "clinch"
    ],
    "tags": [
      "clinch exit",
      "exits",
      "breaks",
      "re-clinch"
    ],
    "skills": [
      "int-clinch-exit",
      "exits",
      "int-strike-to-clinch"
    ],
    "alsoTrains": [
      "strike-knee",
      "counter",
      "hand-fight",
      "range"
    ],
    "setup": "Both players in a neutral clinch: one underhook and one overhook each, or collar and bicep ties.",
    "problem": "Either player can break the clinch at any time. The breaker wants to hit on the way out. The other player wants to hit them as they break, or tie up again.",
    "a": {
      "task": "Break, and land a body strike on the way out.",
      "constraints": "Either player can break first.",
      "win": "Body strike on the exit, then out to range."
    },
    "b": {
      "task": "Punish the break, or re-clinch.",
      "constraints": "Same rules as A.",
      "win": "Body strike as A breaks, or a new tie within 2 seconds."
    },
    "rules": [
      "Body and leg targets only, light contact. No head contact.",
      "No takedowns.",
      "Whoever breaks first plays A's role for that exchange."
    ],
    "scoring": "Breaker: body strike on the exit = 1, exit clean to range = 1. Partner: body strike on the break = 1, re-clinch = 1.",
    "reset": "Back to the neutral clinch after each exchange.",
    "kneesElbows": {
      "status": "variant",
      "note": "No knees/elbows variant: this is the base game, with punches and kicks only. Players who train knees can add controlled knees to the body on the break, worth 2."
    },
    "mmaLink": "Breaks are where a lot of MMA damage happens, because players stop defending when they let go. Next, add takedowns on the break and take it to the wall (Hot Wall).",
    "variations": [
      "Knees players: controlled body knees on the break score 2.",
      "Add a takedown threat: the partner scores 2 for a hip touch as the breaker leaves.",
      "Start against the wall.",
      "Breaker must create space with a frame before striking."
    ],
    "coachNotes": "Players will start breaking with a frame, a push or a strike and leaving on an angle. Partners will start following the break. Watch for the moment both players relax as the clinch opens. That's the problem this game is about.",
    "keyBehaviours": [
      "Framing to make space before the strike",
      "Leaving on an angle",
      "Guard up as the clinch opens",
      "Following the break with a strike",
      "Re-tying when the partner breaks badly"
    ]
  },
  {
    "slug": "catch-and-dump",
    "name": "Catch & Dump",
    "discipline": "mma",
    "level": "intermediate",
    "core": [
      "kicks",
      "block",
      "takedowns",
      "ground control"
    ],
    "weapons": [
      "kicks",
      "punches",
      "takedowns"
    ],
    "tags": [
      "kick catch",
      "takedowns",
      "caught kick",
      "controlled finishes"
    ],
    "skills": [
      "int-catch-kick-td",
      "def-kick-catch",
      "kick-round",
      "int-td-to-control"
    ],
    "alsoTrains": [
      "td-trips",
      "recover-reset",
      "counter",
      "base-posture"
    ],
    "setup": "Kicking range, on mats. A kicks, B catches. Shin pads. Both players should be able to fall safely. Switch every round.",
    "problem": "A kicks to the body. B wants to catch the kick and turn it into a takedown. A wants to land the kick, or get the leg back and hit B.",
    "a": {
      "task": "Land a body kick, or free a caught leg and return fire.",
      "constraints": "Round kicks to the body at 30% power. Punches to the body after a free.",
      "win": "A clean kick, or leg freed and a body touch landed."
    },
    "b": {
      "task": "Catch the kick and take A down into a hand-free position.",
      "constraints": "Controlled takedowns only. Don't sweep the standing leg at speed.",
      "win": "A on the mat with you on top, hand free, within 3 seconds."
    },
    "rules": [
      "Mats only. Body kicks at 30% power. No head contact.",
      "B steps through and lowers A to the mat. No fast sweeps of the standing leg, no slams.",
      "If A can't free the leg, A sits down under control. Don't fight it into a bad fall.",
      "The exchange ends at a score or after 5 seconds."
    ],
    "scoring": "A: clean kick = 1, leg freed and body touch = 2. B: catch = 1, catch to the mat with a hand free = 3.",
    "reset": "After each exchange.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "In MMA, a caught kick is a takedown, so kicks have to respect the catch. Players start learning when a body kick is safe and when it isn't.",
    "variations": [
      "Easier: b scores for catching and making A hop twice. No takedowns.",
      "Wrestlers and judoka only: allow sweeps of the standing leg, at controlled speed.",
      "A can throw a punch before the kick, so B can't just wait for it.",
      "B can also check or evade, and counter for 1."
    ],
    "coachNotes": "Kickers will start kicking after a punch, kicking from further out or kicking only when B is moving, because the catch costs them. Catchers will find the takedown that works for their body. Don't show one dump. Pair by size and keep an eye on falls.",
    "keyBehaviours": [
      "Kicks set up rather than thrown cold",
      "Retracting the kick fast",
      "B taking the impact before trapping the leg",
      "Hopping and posting to stay up",
      "B landing with a hand free"
    ]
  },
  {
    "slug": "hot-wall",
    "name": "Hot Wall",
    "discipline": "mma",
    "level": "intermediate",
    "core": [
      "straight",
      "looping",
      "kicks",
      "clinch",
      "takedowns"
    ],
    "weapons": [
      "punches",
      "kicks",
      "clinch",
      "takedowns"
    ],
    "tags": [
      "cage",
      "wall wrestling",
      "mixed",
      "controlled finishes"
    ],
    "skills": [
      "int-cage-mixed",
      "clinch-cage-attack",
      "clinch-cage-escape",
      "strike-cage",
      "cage-awareness"
    ],
    "alsoTrains": [
      "td-cage-finish",
      "clinch-underhooks",
      "getup-wall",
      "space-cutoff"
    ],
    "setup": "B starts with their back a step from the wall or cage, A in front at striking range. Mats underneath. Tape a line on the mat about three steps out from the wall: that's the center.",
    "problem": "Everything is live at the wall: body strikes, clinch and takedowns. A wants to keep B there or take B down. B wants to get back to the center.",
    "a": {
      "task": "Pin B on the wall or take B down.",
      "constraints": "Body strikes, clinch, controlled takedowns.",
      "win": "Takedown, or a 10-second pin with strike touches."
    },
    "b": {
      "task": "Get back to the center.",
      "constraints": "Same weapons as A.",
      "win": "Both feet past the line, facing A."
    },
    "rules": [
      "Body and leg strikes only, light contact. No head contact.",
      "Controlled takedowns: no slams, no lifting both feet, no driving heads into the wall.",
      "A pin is B's back on the wall with A in contact. A must land a body or thigh touch at least every 3 seconds to keep the pin count going.",
      "Mats under the wall."
    ],
    "scoring": "A: takedown = 2, 10-second pin with touches = 1. B: past the line = 2, takedown on A = 2.",
    "reset": "After a score, or at 45 seconds.",
    "kneesElbows": {
      "status": "variant",
      "note": "No knees/elbows variant: this is the base game, with no knees. Players who train knees can add controlled knees to the thigh and body in the clinch."
    },
    "mmaLink": "This is the cage fight: most MMA rounds spend time here, and it's where wrestlers and strikers meet. When a takedown lands, carry on into Get Up Hot.",
    "variations": [
      "Knees players: controlled knees to the thigh and body.",
      "Wrestlers and judoka only: live takedown finishes, under control.",
      "Start in the clinch with B's back already on the wall.",
      "Play in a corner if your space has one."
    ],
    "coachNotes": "The touch-every-3-seconds rule stops A from just leaning. A has to free a hand, which gives B a chance to escape. B will learn when to fight hands, when to strike and when to walk out. Ask: 'What got you off the wall?'",
    "keyBehaviours": [
      "A cutting off the exit along the wall",
      "B circling instead of backing straight up",
      "Underhooks to turn off the wall",
      "Strikes to make space before the escape",
      "Takedown attempts when B tries to walk out"
    ]
  },
  {
    "slug": "get-up-hot",
    "name": "Get Up Hot",
    "discipline": "mma",
    "level": "intermediate",
    "core": [
      "takedowns",
      "clinch",
      "straight",
      "ground control"
    ],
    "weapons": [
      "punches",
      "clinch",
      "takedowns",
      "ground control"
    ],
    "tags": [
      "get-ups",
      "wall walk",
      "clinch exit",
      "cage"
    ],
    "attribution": "Extends Get Up (this library).",
    "skills": [
      "int-getup-strike",
      "int-clinch-exit",
      "recover-reset",
      "phase-transitions",
      "int-cage-mixed"
    ],
    "alsoTrains": [
      "getup-wall",
      "mat-return",
      "exits",
      "clinch-cage-escape"
    ],
    "setup": "B sits with their back against the wall or cage. A is in front, controlling. Tape a line on the mat about three steps from the wall.",
    "problem": "Standing up isn't the end. Once B is up, A can strike to the body or try to take B down again. B has to get up, get out of the clinch and back to striking range.",
    "a": {
      "task": "Keep B down. Once B is up, hit B or bring them back down.",
      "constraints": "Body strikes only once B is standing. Controlled takedowns.",
      "win": "B back on the mat, or a body touch as B leaves the clinch."
    },
    "b": {
      "task": "Stand, break away from the wall and get past the line.",
      "constraints": "Body strikes allowed once standing.",
      "win": "Past the line, facing A, without being touched on the way."
    },
    "rules": [
      "No strikes while B is on the mat.",
      "Once B is standing, body and leg strikes are live, light contact. No head contact.",
      "Controlled takedowns only: no slams, no lifting both feet.",
      "Mats under the wall."
    ],
    "scoring": "B: standing = 1, past the line untouched = 2. A: B back on the mat = 2, body touch as B breaks away = 1.",
    "reset": "After B crosses the line or goes back down, or at 60 seconds.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Plenty of MMA fighters get up and then get hit, or taken straight back down. This game makes the get-up a three-phase problem: ground, clinch, striking.",
    "variations": [
      "A can land open-palm touches to the shoulders while B is still down.",
      "Wrestlers and judoka only: live takedown finishes, under control.",
      "Start in the open mat with no wall (see Stand & Return).",
      "Add the Down by Three layer for late-round pressure."
    ],
    "coachNotes": "Players treat standing up as winning, and then get caught relaxing. The points after standing fix that. Watch for B framing and striking to break away, and A following the break.",
    "keyBehaviours": [
      "Hand fighting while standing up",
      "Framing to break away from the wall",
      "Leaving on an angle along the wall",
      "Guard up as soon as the feet are under",
      "A re-shooting as B breaks away"
    ]
  },
  {
    "slug": "striker-vs-wrestler",
    "name": "Striker vs Wrestler",
    "discipline": "mma",
    "level": "intermediate",
    "core": [
      "straight",
      "looping",
      "kicks",
      "takedowns"
    ],
    "weapons": [
      "punches",
      "kicks",
      "takedowns"
    ],
    "tags": [
      "asymmetric",
      "takedown defense",
      "cutting off",
      "phase choice"
    ],
    "skills": [
      "int-phase-choice",
      "int-sprawl-strike",
      "int-strike-to-td",
      "space-cutoff"
    ],
    "alsoTrains": [
      "tdd-frames",
      "strike-td-aware",
      "tdd-sprawl",
      "td-level-change",
      "exits"
    ],
    "setup": "Open space with a wall on one side, on mats. A is the striker, B is the wrestler. Switch roles every round.",
    "problem": "Each player only scores in their own phase. The striker wants to hit and keep it standing. The wrestler has to cut off space and hide the shot.",
    "a": {
      "task": "Striker: land body strikes and keep it standing.",
      "constraints": "Strikes only. No takedowns.",
      "win": "Body strike, or a stopped shot with an exit back to range."
    },
    "b": {
      "task": "Wrestler: take A down.",
      "constraints": "Strikes only as setups. Controlled takedowns.",
      "win": "A takedown or a locked grip on the hips (see Rules)."
    },
    "rules": [
      "Body and leg strikes only, light contact. No head contact.",
      "Base game: a takedown is a two-hand lock on A's hips or legs held for 2 seconds. Stop there.",
      "B's strikes don't score. A B strike not followed by a shot or tie within 2 seconds is a point to A.",
      "Mats only."
    ],
    "scoring": "A: body strike = 1, stopped shot and exit to range = 2. B: takedown = 3. B strike with no follow-up = 1 to A.",
    "reset": "After a takedown, or 3 seconds after a stopped shot.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "The classic MMA matchup. Playing both roles teaches you what each style fears most.",
    "variations": [
      "Wrestlers and judoka only: live takedown finishes, under control.",
      "Striker scores 1 for every 30 seconds it stays standing.",
      "Start with the striker's back near the wall.",
      "Add the Down by Three layer, with the striker behind."
    ],
    "coachNotes": "The wrestler's strike rule forces strikes to become setups, so B will start walking A to the wall and shooting behind strikes. The striker will learn to circle, frame and exit on an angle. Ask the striker: 'Where were you when they got the shot?'",
    "keyBehaviours": [
      "B cutting off the ring toward the wall",
      "B shooting behind strikes",
      "A circling away from the wall",
      "A framing and exiting after a sprawl",
      "A's stance staying ready to sprawl"
    ]
  },
  {
    "slug": "choose-your-fight",
    "name": "Choose Your Fight",
    "discipline": "mma",
    "level": "advanced",
    "core": [
      "straight",
      "looping",
      "kicks",
      "clinch",
      "takedowns",
      "ground control"
    ],
    "weapons": [
      "punches",
      "kicks",
      "clinch",
      "takedowns",
      "ground strikes"
    ],
    "tags": [
      "phase choice",
      "game plan",
      "pacing",
      "sparring",
      "hidden goals"
    ],
    "skills": [
      "int-phase-choice",
      "phase-transitions",
      "energy-management",
      "pressure-counter"
    ],
    "alsoTrains": [
      "reading",
      "composure",
      "fight-iq-scoring",
      "hard-to-read"
    ],
    "setup": "Full MMA space with a wall if you have one, on mats. Before each 5-minute round, each player secretly writes down a home phase: striking, clinch or ground.",
    "problem": "Points in your home phase count double. Steer the fight there, keep your partner out of theirs, and work out which one they picked.",
    "a": {
      "task": "Get the fight into your home phase and score there.",
      "constraints": "Everything at the agreed contact level.",
      "win": "More points than B."
    },
    "b": {
      "task": "Same as A.",
      "constraints": "Same as A.",
      "win": "More points than A."
    },
    "rules": [
      "Body and leg strikes only, controlled contact. Open-palm touches on the ground. No head contact.",
      "Controlled takedowns only. Live finishes only between players with wrestling or judo experience.",
      "No submissions.",
      "Home phases stay secret until the round ends."
    ],
    "scoring": "Striking: clean body or leg strike = 1. Clinch: wall pin or posture break for 3 seconds = 1. Ground: takedown = 1, hand free on top for 3 seconds = 1. Home-phase points count double. At the end, guess your partner's phase: right guess = 2.",
    "reset": "5-minute rounds. Restart in the center after a stoppage.",
    "kneesElbows": {
      "status": "variant",
      "note": "No knees/elbows variant: this is the base game, with no knees or elbows. Groups where both players train them can allow controlled body knees in the clinch."
    },
    "mmaLink": "Real MMA fights are won by fighting where you're stronger. This is the game plan problem, inside a single round.",
    "variations": [
      "Easier: only one player has a home phase, and it's not secret.",
      "Add the Down by Three layer.",
      "Players have to pick their weakest phase as home.",
      "3-minute rounds for less experienced groups."
    ],
    "coachNotes": "This is a nearly live game for players who already know the other games. The double points make players commit to a plan. The guess makes them read their partner's. Ask afterwards: 'When did you know what they'd picked? What did you do about it?'",
    "keyBehaviours": [
      "Steering toward a phase instead of reacting",
      "Denying the partner's phase",
      "Pacing over 5 minutes",
      "Changing the plan when it isn't working",
      "Reading the partner's intentions"
    ],
    "continuous": true
  },
  {
    "slug": "down-by-three",
    "name": "Down by Three",
    "discipline": "mma",
    "level": "intermediate",
    "layer": true,
    "core": [
      "straight",
      "looping",
      "kicks",
      "takedowns"
    ],
    "weapons": [
      "punches",
      "kicks",
      "takedowns"
    ],
    "tags": [
      "composure",
      "pacing",
      "fight IQ",
      "layerable"
    ],
    "skills": [
      "composure",
      "energy-management",
      "pressure-counter"
    ],
    "alsoTrains": [
      "fight-iq-scoring"
    ],
    "setup": "Layer onto any scored game. Use longer rounds (4–5 minutes). One player starts the round 0–3 down. Swap next round.",
    "problem": "One player is losing and the clock is running. They have to decide when to take risks. The leader has to decide how to protect the lead.",
    "a": {
      "task": "Trailing: close the gap before time runs out.",
      "constraints": "The base game's rules.",
      "win": "Level or ahead at the end."
    },
    "b": {
      "task": "Leading: keep the lead.",
      "constraints": "The base game's rules. No stalling.",
      "win": "Still ahead at the end."
    },
    "rules": [
      "Inherit weapons, targets and contact from the base game. No head contact.",
      "The coach calls the time left every minute and at 30 seconds.",
      "Points in the last 30 seconds count double.",
      "Ten seconds without a scoring attempt gives a point to the other player."
    ],
    "scoring": "Base-game points, starting at A 0, B 3. Double points in the last 30 seconds.",
    "reset": "As in the base game.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Fights are scored by rounds. Knowing when to push and when to save energy is part of fighting. Use this layer on Striker vs Wrestler or Choose Your Fight.",
    "variations": [
      "Hide the score from the trailing player until 1 minute is left.",
      "Start 0–5 for a bigger gap.",
      "30 seconds' rest between rounds to add fatigue."
    ],
    "coachNotes": "Watch what changes when players feel behind. Some rush and get countered, some freeze. Both are useful information. After the round, ask the trailing player when they decided to push and what it cost them.",
    "keyBehaviours": [
      "Pacing across the round",
      "Risk that rises late in the round",
      "Leaders managing range instead of stalling",
      "Composure when behind"
    ]
  },
  {
    "slug": "one-hand-free",
    "name": "One Hand Free",
    "discipline": "ground",
    "level": "foundation",
    "core": [
      "ground control"
    ],
    "weapons": [
      "ground control"
    ],
    "tags": [
      "balance",
      "top control",
      "no strikes"
    ],
    "setup": "Pick a position where the bottom player's main defense is to off-balance the top player: mount, closed guard or half guard. Change position each round. The top player has one hand raised and free, as if about to strike.",
    "problem": "The bottom player tries to off-balance the top player. The top player tries to stay balanced and in control with one hand free and raised to strike. No strikes are thrown: this game is about balance.",
    "a": {
      "task": "Top: stay balanced and in control with a hand free and raised.",
      "constraints": "One hand off your partner and raised at all times. Switch hands whenever you need to. No strikes.",
      "win": "Every 15 seconds in position without posting both hands."
    },
    "b": {
      "task": "Bottom: off-balance the top player. Make them post, then sweep or stand up.",
      "constraints": "No submissions. No strikes.",
      "win": "Top posts both hands, or you sweep or stand up."
    },
    "rules": [
      "No strikes. This game is about balance and control.",
      "Positions: mount, closed guard or half guard. In each of these, off-balancing the top player is the bottom player's first defense.",
      "Top keeps one hand free and raised at all times, and may switch hands.",
      "Both of top's hands on the mat or on the bottom player for more than 2 seconds is a point to bottom.",
      "Play is continuous. A point doesn't stop play. After a sweep, keep going with roles swapped: the new top player raises a hand. If bottom stands up, restart in the starting position.",
      "Rounds of 2 to 3 minutes. Start each round in a different position."
    ],
    "scoring": "Top: 1 for every 15 seconds held without a two-hand post. Bottom: 1 for forcing a two-hand post, 2 for a sweep or a stand-up.",
    "reset": "Play through every point. Only a stand-up sends you back to the start.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "You can't hit what you can't hold. Ground and pound starts with being able to free a hand without losing position.",
    "variations": [
      "Harder: the top player can tap the bottom player's shoulders and chest with an open palm, no impact (see Palms Down).",
      "Harder still: the top player throws controlled body shots into a pad held on the bottom player's chest.",
      "The bottom player scores 1 for trapping the free wrist for 3 seconds.",
      "Add the wall: start with the bottom player's head near the wall so they can use it to stand up."
    ],
    "coachNotes": "This game trains both players. The top player learns to stay balanced with a hand free. The bottom player learns that off-balancing is the first defense against ground and pound. Expect the top player to be stiff and wide at first, and the bottom player to push with the arms. Resist coaching knees and hips. The game will do it.",
    "keyBehaviours": [
      "Top: a base that adapts to the bottom player",
      "Top: switching the free hand to rebalance",
      "Top: using hips and weight instead of hands",
      "Bottom: bumping and shifting the hips to tip the top player",
      "Bottom: attacking toward the side of the raised hand",
      "Bottom: going straight from an off-balance into a sweep"
    ],
    "skills": [
      "gnp-one-hand-free",
      "bottom-sweep"
    ],
    "alsoTrains": [
      "bottom-guard-strikes",
      "bottom-tie-up",
      "bottom-frames",
      "base-posture"
    ],
    "continuous": true
  },
  {
    "slug": "posture-up",
    "name": "Posture Up",
    "discipline": "ground",
    "level": "foundation",
    "core": [
      "ground control"
    ],
    "weapons": [
      "ground control"
    ],
    "tags": [
      "closed guard",
      "posture",
      "no strikes"
    ],
    "setup": "Top in the bottom player's closed guard, kneeling.",
    "problem": "Top wants to get postured up with a hand free to strike. Bottom wants to break the posture down and hold it there.",
    "a": {
      "task": "Top: posture up, with your spine upright and a hand free, for 3 seconds.",
      "constraints": "No strikes. No guard passing.",
      "win": "3 seconds postured with one hand raised."
    },
    "b": {
      "task": "Bottom: break the posture and hold the top player's head down.",
      "constraints": "No submissions. No strikes.",
      "win": "Top player's head held below your chest for 3 seconds."
    },
    "rules": [
      "No strikes.",
      "No submissions.",
      "Play is continuous. A point doesn't stop play. After a point, keep playing from wherever you are.",
      "Rounds of 2 to 3 minutes."
    ],
    "scoring": "Top: 1 for every 3 seconds postured with a hand raised. Bottom: 1 for every 3 seconds holding the top player's head below your chest, 2 for a sweep.",
    "reset": "After a sweep, keep going from the new position with roles swapped.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "In MMA, the bottom player breaks posture to stop strikes. The top player postures to make strikes possible.",
    "variations": [
      "Top can stand up in the guard.",
      "Bottom can sweep for 2.",
      "Harder: open-palm taps to the chest once postured.",
      "Elbows players only: a slow touch elbow to the chest once postured."
    ],
    "coachNotes": "Bicep grips, hands on the hips and posting will show up on their own. Between rounds, ask the top player what kept them upright.",
    "keyBehaviours": [
      "Hand placement on the hips",
      "Breaking grips",
      "Posture recovery",
      "Free hand ready"
    ],
    "skills": [
      "gnp-guard-posture",
      "bottom-guard-strikes"
    ],
    "alsoTrains": [
      "gnp-one-hand-free",
      "hand-fight"
    ],
    "continuous": true
  },
  {
    "slug": "palms-down",
    "name": "Palms Down",
    "discipline": "ground",
    "level": "foundation",
    "core": [
      "ground control"
    ],
    "weapons": [
      "ground control"
    ],
    "tags": [
      "top control",
      "one hand free",
      "open-palm touch",
      "no strikes",
      "force regulation"
    ],
    "skills": [
      "gnp-targets",
      "gnp-one-hand-free",
      "force-regulation",
      "bottom-tie-up"
    ],
    "alsoTrains": [
      "bottom-frames",
      "bottom-sweep"
    ],
    "setup": "Start in mount, closed guard or half guard (change each round). Top has one hand free and raised, as in One Hand Free.",
    "problem": "The next step after One Hand Free. The top player can now place an open palm on the chest or shoulders, but it only counts if they still hold position afterwards.",
    "a": {
      "task": "Top: place open-palm touches without losing position.",
      "constraints": "Open palm, placed, no impact. Chest and shoulders only. A hand free and raised between touches.",
      "win": "A touch with position still held 2 seconds later."
    },
    "b": {
      "task": "Bottom: trap the free hand, sweep or get up.",
      "constraints": "No submissions. No strikes.",
      "win": "Wrist trapped for 3 seconds, a sweep, or a get-up."
    },
    "rules": [
      "No strikes. A touch is a placed open palm with no impact.",
      "No head contact. Touches go below the collarbone.",
      "Bottom calls force as in Light Hands. A 'hard' touch is a point to bottom.",
      "Two hands down for more than 2 seconds = point to bottom.",
      "Play is continuous. A point doesn't stop play. After a sweep, keep going with roles swapped. After a stand-up, restart.",
      "Rounds of 2 to 3 minutes."
    ],
    "scoring": "Top: 1 per touch that holds. Bottom: 1 for a 3-second wrist trap or a two-hand post, 2 for a sweep or get-up.",
    "reset": "Only a stand-up sends you back to the start.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "This is ground and pound with the impact taken out: find a target, make range, and stay on. A strike from top only matters if you're still on top after you throw it.",
    "variations": [
      "Harder: controlled body shots to a pad held on the bottom player's chest.",
      "Bottom scores 1 for every touch they deflect.",
      "Put the bottom player's back against the wall.",
      "Easier: go back to One Hand Free if touches keep costing position."
    ],
    "coachNotes": "The top player's question is how much they can commit to a touch without losing the hold. Expect big, reaching touches early on, followed by a sweep. Don't coach posture. Let lost positions show the cost. Bottom players will find that the touch is their moment to move.",
    "keyBehaviours": [
      "Touches that don't shift the base",
      "Making space before a touch",
      "Switching the free hand",
      "Bottom moving on the touch",
      "Light, consistent contact"
    ],
    "continuous": true
  },
  {
    "slug": "tie-up-or-get-up",
    "name": "Tie Up or Get Up",
    "discipline": "ground",
    "level": "foundation",
    "core": [
      "ground control"
    ],
    "weapons": [
      "ground control"
    ],
    "tags": [
      "bottom",
      "tie-ups",
      "frames",
      "sweeps",
      "no strikes"
    ],
    "skills": [
      "bottom-tie-up",
      "bottom-frames",
      "bottom-guard-strikes",
      "bottom-sweep"
    ],
    "alsoTrains": [
      "getup-open",
      "gnp-one-hand-free"
    ],
    "setup": "Start in mount, half guard or closed guard (rotate each round). Top keeps one hand free and raised.",
    "problem": "A game for the bottom player. Top is holding a hand free to strike. Bottom shuts that down by tying up, wins space back with frames, or gets out.",
    "a": {
      "task": "Top: hold position with a hand free and raised.",
      "constraints": "A hand free at all times. Switching hands is fine. No strikes, no submissions.",
      "win": "Every 20 seconds held with a hand free."
    },
    "b": {
      "task": "Bottom: tie up, re-guard, sweep or get up.",
      "constraints": "No strikes, no submissions.",
      "win": "Any scoring action. Bigger changes score more."
    },
    "rules": [
      "No strikes. No submissions.",
      "No head contact.",
      "Top always keeps one hand free and raised.",
      "Play is continuous. A point doesn't stop play. After a tie-up point, bottom lets go and play goes on. After a sweep, keep going with roles swapped. After a stand-up, restart.",
      "Rounds of 2 to 3 minutes. Change the starting position each round."
    ],
    "scoring": "Bottom: 1 for trapping the free hand for 3 seconds, 2 for recovering guard from mount or half guard, 3 for a sweep or stand-up. Top: 1 for every 20 seconds held with a hand free.",
    "reset": "Only a stand-up sends you back to the start.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "On the bottom in MMA you're losing the round while you wait. A tie-up buys time. A frame, sweep or get-up changes the fight. The scoring ranks them that way.",
    "variations": [
      "Harder: top can place open-palm touches (see Palms Down), and bottom scores for each one blocked.",
      "Bottom's back on the wall: a wall walk to standing scores 3.",
      "A tie-up only scores if bottom moves to a better position within 3 seconds."
    ],
    "coachNotes": "Players often settle for the tie-up because it feels safe. The scoring makes it worth the least. Look for bottom players using the tie-up to move, not to stall. Don't name frames or hip escapes first. Ask: 'What gave you space?'",
    "keyBehaviours": [
      "Controlling the free hand",
      "Frames on the hips and neck",
      "Hip movement to re-guard",
      "Moving off the tie-up",
      "Sweeps timed to top's weight shifts"
    ],
    "continuous": true
  },
  {
    "slug": "wall-walk-race",
    "name": "Wall Walk Race",
    "discipline": "ground",
    "level": "foundation",
    "core": [
      "ground control",
      "takedowns"
    ],
    "weapons": [
      "ground control"
    ],
    "tags": [
      "cage",
      "wall walk",
      "get-ups",
      "mat returns",
      "no strikes"
    ],
    "skills": [
      "getup-wall",
      "bottom-sweep",
      "mat-return"
    ],
    "alsoTrains": [
      "gnp-one-hand-free",
      "cage-awareness"
    ],
    "setup": "Bottom sits or lies with back and shoulders against the wall or cage. Top is in bottom's guard or half guard with one hand free and raised.",
    "problem": "Bottom wants to use the wall to stand or sweep. Top wants to keep them down, and bring them back down if they start to rise.",
    "a": {
      "task": "Top: keep B down.",
      "constraints": "A hand free and raised while B's hips are on the mat. Both hands allowed once B's hips come up. No strikes.",
      "win": "Every 15 seconds B stays down, or B brought back down after rising."
    },
    "b": {
      "task": "Bottom: stand up using the wall, or sweep.",
      "constraints": "No strikes, no submissions.",
      "win": "Standing with no leg grip from A, or a sweep."
    },
    "rules": [
      "No strikes. No submissions.",
      "No head contact.",
      "Top keeps a hand free while bottom's hips are on the mat.",
      "Rounds of 2 to 3 minutes, then switch.",
      "Play is continuous. A point doesn't stop play. If B stands up with no leg grip from A, restart on the mat. After a sweep, keep going with roles swapped."
    ],
    "scoring": "Bottom: stand up = 2, sweep = 2. Top: 1 for every 15 seconds B stays down, 2 for bringing a rising bottom player back down.",
    "reset": "Restart only after a clean stand-up.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Most MMA get-ups happen against the cage. Progress to Get Up Hot: standing is only the start, and you still have to get out without being hit or taken down again.",
    "variations": [
      "Top can place open-palm touches (see Palms Down) while bottom is down.",
      "Bottom starts on one knee.",
      "Start side-on to the wall so bottom has to turn into it."
    ],
    "coachNotes": "Don't teach the wall walk. The wall is the information. Players will find posts, underhooks and shoulder walks on their own. Top players learn that keeping a hand free while bottom rises is expensive, which is why both hands free up once the hips come off the mat.",
    "keyBehaviours": [
      "Using the wall as a support",
      "Underhooks and posts to rise",
      "Sweeps when top commits to stopping the stand",
      "Top switching to mat returns"
    ],
    "continuous": true
  },
  {
    "slug": "pass-and-hold",
    "name": "Pass and Hold",
    "discipline": "ground",
    "level": "intermediate",
    "core": [
      "ground control"
    ],
    "weapons": [
      "ground control"
    ],
    "tags": [
      "guard passing",
      "transitions",
      "no strikes"
    ],
    "setup": "Top standing or kneeling in the bottom player's open guard.",
    "problem": "Top passes to side control or mount, then has to free a hand and hold the position. Bottom recovers guard or gets up.",
    "a": {
      "task": "Pass, then hold with one hand free and raised for 10 seconds.",
      "constraints": "No strikes.",
      "win": "A pass, then every 10 seconds held with a hand free."
    },
    "b": {
      "task": "Recover guard or get up.",
      "constraints": "No submissions.",
      "win": "Guard recovered, or standing."
    },
    "rules": [
      "No strikes.",
      "No submissions.",
      "Top only scores the hold while a hand is free and raised.",
      "Play is continuous. A point doesn't stop play. If bottom recovers guard, top starts passing again. If bottom stands up, restart.",
      "Rounds of 2 to 3 minutes."
    ],
    "scoring": "Top: 2 for a pass, 1 for every 10 seconds held with a hand free. Bottom: 2 for recovering guard, 2 for standing up.",
    "reset": "Only a stand-up sends you back to the start.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Passing without being able to strike after the pass doesn't win MMA fights. This joins the pass to the pound.",
    "variations": [
      "Start with the bottom player's back against the wall.",
      "Harder: after the pass, the top player can tap with an open palm."
    ],
    "coachNotes": "Watch the moment just after the pass, when players tend to commit both hands. That moment is what this game is about.",
    "keyBehaviours": [
      "Settling after a pass",
      "Freeing a hand without losing position",
      "Wall-aware positioning"
    ],
    "skills": [
      "gnp-pass-to-strike"
    ],
    "alsoTrains": [
      "gnp-one-hand-free",
      "bottom-frames",
      "getup-open"
    ],
    "continuous": true
  },
  {
    "slug": "keep-the-back",
    "name": "Keep the Back",
    "discipline": "ground",
    "level": "intermediate",
    "core": [
      "ground control"
    ],
    "weapons": [
      "ground control"
    ],
    "tags": [
      "back control",
      "back defense",
      "hand fighting",
      "no strikes"
    ],
    "skills": [
      "bottom-back-defense",
      "sub-back-take",
      "gnp-ride",
      "gnp-one-hand-free"
    ],
    "alsoTrains": [
      "composure",
      "getup-open"
    ],
    "setup": "A is on B's back with a seatbelt grip (one arm over the shoulder, one under the arm) and one hook in. Open mat, or near the wall.",
    "problem": "A wants to keep the back and free a hand to strike. B wants to beat the hands, stop the second hook and escape by turning in or standing up.",
    "a": {
      "task": "Keep the back and free a hand.",
      "constraints": "No strikes, no submissions, no neck grips.",
      "win": "Every 5 seconds on the back with a hand free and raised."
    },
    "b": {
      "task": "Escape the back.",
      "constraints": "No strikes, no submissions.",
      "win": "Turn to face A, or stand up and separate."
    },
    "rules": [
      "No strikes. No submissions. No grips on the neck.",
      "No head contact.",
      "A only scores the hold with one hand free and raised.",
      "Rounds of 2 to 3 minutes.",
      "Play is continuous. A point doesn't stop play. If B turns in and ends on top, keep going with roles swapped. If B stands and separates, restart on the back."
    ],
    "scoring": "A: second hook in = 1, every 5 seconds with a hand free = 1. B: seatbelt broken = 1, turn in or stand and separate = 2.",
    "reset": "Only a stand-up and separation sends you back to the start.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "In MMA the back is where chokes and strikes come at once. Bottom has to fight the hands and hooks while keeping the option to stand. Pair with Stand & Return, where the back gets taken during a get-up.",
    "variations": [
      "Harder: open-palm touches to the shoulders and side of the body once a hand is free.",
      "Start near the wall. B can use it to stand.",
      "For pure back-attack games with chokes, use Slime Mold Grappling."
    ],
    "coachNotes": "Freeing a hand from the back is harder than from mount, and top players will lose the back by overcommitting to it. Bottom players often fight with their whole body. The scoring rewards fighting the hands first. Don't prescribe an escape side.",
    "keyBehaviours": [
      "Hand fighting the seatbelt",
      "Hiding and clearing hooks",
      "Top keeping chest contact with a hand free",
      "Turning in when a hook slips",
      "Standing up from the back"
    ],
    "continuous": true
  },
  {
    "slug": "stand-in-guard",
    "name": "Stand in Guard",
    "discipline": "ground",
    "level": "intermediate",
    "core": [
      "ground control"
    ],
    "weapons": [
      "ground control"
    ],
    "tags": [
      "open guard",
      "standing top",
      "posture",
      "get-ups",
      "no strikes"
    ],
    "skills": [
      "gnp-guard-posture",
      "gnp-pass-to-strike",
      "bottom-guard-strikes",
      "int-getup-strike"
    ],
    "alsoTrains": [
      "bottom-frames",
      "gnp-standing-over",
      "getup-open"
    ],
    "setup": "Bottom on their back in open guard. Top standing in front, within reach of bottom's legs.",
    "problem": "Top wants to stay tall over the guard with a hand free, or pass to a hand-free hold. Bottom wants to break top down, sweep, or stand up and get away.",
    "a": {
      "task": "Top: stay tall with a hand free, or pass and hold.",
      "constraints": "No strikes, no submissions. Stay within arm's reach of bottom's hips to score the posture point.",
      "win": "3 seconds tall with a hand free, or a pass held with a hand free."
    },
    "b": {
      "task": "Bottom: break top down, sweep, or stand up.",
      "constraints": "No strikes, no kicks, no submissions.",
      "win": "Top's hand or knee forced to the mat, a sweep, or standing two steps away."
    },
    "rules": [
      "No strikes and no up-kicks in the base game.",
      "No submissions.",
      "No head contact.",
      "Top's posture point only counts within arm's reach of bottom's hips.",
      "Rounds of 2 to 3 minutes.",
      "Play is continuous. A point doesn't stop play. After a sweep, keep going with roles swapped. If bottom stands and separates, restart in open guard."
    ],
    "scoring": "Top: 3 seconds tall = 1, pass held with a hand free = 2. Bottom: top's hand or knee to the mat = 1, sweep = 2, stand up and separate = 2.",
    "reset": "Only a stand-up and separation sends you back to the start.",
    "kneesElbows": {
      "status": "none"
    },
    "mmaLink": "Standing over a downed fighter happens all the time in MMA, and pure BJJ rarely trains it. Often the bottom player's best answer is to get up. Progress with touch up-kicks to the body for bottom and open-palm touches for top.",
    "variations": [
      "Harder: bottom can throw touch up-kicks to the belly. Never above the chest.",
      "Harder: top can place open-palm touches to the body once tall.",
      "Top must stay standing, so passing only works by walking around the legs.",
      "Bottom's back against the wall."
    ],
    "coachNotes": "Top players will want to dive in. The scoring rewards staying tall. Bottom players will find that feet on the hips and knees control distance, and that standing up is often easier than sweeping. Ask bottom: 'When could you have got up?'",
    "keyBehaviours": [
      "Top staying tall within reach",
      "Feet controlling distance",
      "Bottom standing up when top steps back",
      "Passing around the legs to a hand-free hold",
      "Sweeps when top leans in"
    ],
    "continuous": true
  },
  {
    "slug": "bjj-slime-mold",
    "name": "BJJ games at Slime Mold Grappling",
    "discipline": "bjj",
    "level": "foundation",
    "external": "https://slimemoldgrappling.com/games/index.html",
    "core": [],
    "weapons": [],
    "tags": [
      "submissions",
      "guard",
      "pins"
    ],
    "problem": "For pure BJJ and submission grappling, use the Slime Mold Grappling game library. It's excellent, ecological, and organized by position.",
    "kneesElbows": {
      "status": "none"
    }
  }
];
