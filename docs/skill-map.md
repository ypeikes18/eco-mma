# Eco MMA Skill Map

A list of what a fighter has to become attuned to in MMA, an audit of what the current game library trains, and a plan to fill the gaps.

Every item below is a **perception–action problem**: something to perceive (an affordance, a threat, a change in the opponent or the space) and an action that's coupled to it. These are not techniques. Each problem has many functional solutions (degeneracy), and different bodies will solve it differently. The ids are stable so that games can reference them later, for example by replacing the loose `core` field in `data/games.js` with skill ids.

**Priority**
- **core**: needed by every MMA beginner, in the first months of training.
- **important**: needed for competent amateur MMA. Work on it once the core is in place.
- **later**: advanced, or optional (for example elbows and spinning strikes).

**Framing sources** (no new citations): Yearby, Myszka, Grahn, Sievewright, Singer & Davids (2024) on MMA phases and representative design; Rob Gray (*How We Learn to Move*, Perception & Action podcast) on affordances, repetition without repetition and constraint manipulation; Scott Sievewright / Learning to Fight on MMA practice without drilling; Slime Mold Grappling for pure BJJ (linked out, not mapped here).

---

## 1. Skill list (86 skills)

### 1.1 Cross-cutting (15)

| id | Priority | Skill: the perception–action problem |
|---|---|---|
| `range` | core | **Distance management.** Perceive whose range you're in (kick, punch, clinch, shot) and move in or out of it on purpose. |
| `base-posture` | core | **Base and posture.** Keep a stance that lets you strike, defend, sprawl and move all at once, and recover it when it's disturbed. |
| `rhythm-timing` | core | **Rhythm and timing.** Pick up the opponent's rhythm, attack into its gaps, and change your own rhythm. |
| `reading` | core | **Reading.** Pick up early signals (weight shifts, shoulder, hips, level, stance changes) that tell you what's coming. |
| `hard-to-read` | important | **Being hard to read.** Hide your intentions. Make different attacks start the same way, and avoid predictable patterns. |
| `feints` | important | **Deception and feints.** Make the opponent react with a fake (hand, kick, level change), then attack the opening it creates. |
| `cage-awareness` | core | **Cage craft.** Always know where the wall is. Use it to trap the opponent and avoid being trapped against it. |
| `space-cutoff` | important | **Cutting off and escaping space.** Take away the opponent's lanes as you pressure, and find lanes out when you're being pressured. |
| `pressure-counter` | important | **Initiative.** Choose in the moment whether to lead or to counter, and recognize when the opponent has given up the initiative. |
| `phase-transitions` | core | **Phase transitions.** Perceive when the fight is about to change phase (strike, clinch, takedown, ground, get-up), and get there first or stop it. |
| `composure` | core | **Composure under pressure.** Keep perceiving and making decisions while you're being hit, pinned or losing. Don't freeze or panic. |
| `force-regulation` | core | **Force regulation and duty of care.** Match your contact and intensity to the agreed level and to your partner. Being a good partner is a skill in itself. |
| `energy-management` | important | **Energy management.** Spend effort where it pays off and recover inside rounds. Know when a burst is worth it. |
| `recover-reset` | important | **Recovering after being hit or taken down.** Rebuild guard, stance or base fast and return fire or create space. |
| `fight-iq-scoring` | later | **Fight awareness.** Use the clock, the score and the round to change your risk (for example, pushing when you're behind late in a round). |

### 1.2 Striking (24)

| id | Priority | Skill: the perception–action problem |
|---|---|---|
| `strike-straight` | core | **Straight strikes.** Perceive openings on the center line and the range to land jab and cross without falling in. |
| `strike-looping` | core | **Looping strikes.** Perceive openings around the guard (shoulders, flanks, around the arms) and use rotation to land hooks, overhands and uppercuts. |
| `kick-round` | core | **Round kicks.** Perceive when the body or legs are open and a kick is safe given the catch and takedown risk. Kick and get your stance back. |
| `kick-teep` | core | **Teep.** Use the push kick to control the line: stop forward pressure, score on the belly, and set your own range. |
| `kick-low` | important | **Low and calf kicks.** Perceive a planted or heavy lead leg and attack the base. Avoid kicking into a counter or a shot. |
| `strike-knee` | important | **Knees** (opt-out). Perceive knee lanes in the clinch, on entries and against level changes. |
| `strike-elbow` | later | **Elbows** (opt-out). Perceive short lanes in the pocket, the clinch, against the cage and on the ground. |
| `strike-spinning` | later | **Spinning strikes.** Perceive when an opponent's predictable lateral movement or committed exit makes a spinning strike worth the risk. |
| `strike-level-mix` | important | **Changing levels.** Mix legs, body and upstairs so the guard can't cover everything. Use one level to open another. |
| `def-evade` | core | **Evade.** Perceive the strike's line early enough to slip, pull, fade or step off it while staying in position to counter. |
| `def-block` | core | **Block and cover.** Put the guard where the threat actually is, keep posture, and stay ready to fire back. |
| `def-redirect` | core | **Redirect and parry.** Perceive a committed strike and guide it off line to open a counter or an angle. |
| `def-intercept` | important | **Intercept.** Perceive the opponent's entry and hit it first (jab, teep, knee) before they arrive. |
| `def-kick-check` | core | **Checking kicks.** Read a low or body kick early, and check it, lift, or step out without losing base. |
| `def-kick-catch` | important | **Catching kicks.** Perceive a body kick you can trap, and trap it without taking the full impact. |
| `counter` | core | **Countering.** Perceive the opening an opponent creates by attacking, and fill it before it closes. |
| `stance-relationship` | important | **Stance relationship.** Perceive open versus closed stance and what each changes: the lead foot battle, the lines that open, and which kicks are live. |
| `stance-switch` | later | **Switching stance.** Change stance to open new weapons or angles without making a gap. |
| `angles` | core | **Angles.** Step off the line so you can hit while the opponent has to turn before they can answer. |
| `entries` | core | **Entries.** Close the distance safely, through the opponent's weapons, using timing, feints or a strike to cover the entry. |
| `exits` | core | **Exits.** Leave range after an attack without eating the counter or the shot, usually on an angle. |
| `combo-flow` | important | **Flowing combinations.** Let each strike set up the next based on the reaction, rather than a fixed sequence. |
| `strike-cage` | important | **Striking at the wall.** Strike an opponent who's trapped, or strike your way out when you're the one trapped. |
| `strike-td-aware` | core | **Striking with a takedown threat.** Choose stance, weight and weapons so you can strike while staying ready to sprawl. |

### 1.3 Clinch and wrestling (22)

| id | Priority | Skill: the perception–action problem |
|---|---|---|
| `hand-fight` | core | **Hand fighting.** Win the wrist and arm battle so you can attack or tie up, and keep your hands from being controlled. |
| `clinch-inside-position` | core | **Inside position and ties.** Perceive and win inside ties (collar, bicep, wrist, inside hands) that control the opponent's posture. |
| `clinch-underhooks` | core | **Underhooks.** Perceive when an underhook is available and use it to lift, turn and take the back, or to get off the wall. |
| `clinch-overhook` | important | **Overhooks and whizzer.** Use the overhook to deny the underhook, turn the opponent, defend leg attacks, or strike off the tie. |
| `clinch-posture` | core | **Clinch posture.** Keep your head, spine and hips organized in the clinch, and break your opponent's posture. |
| `clinch-cage-attack` | core | **Pinning on the cage.** Hold the opponent on the wall with your head, hips and ties so they can't turn or walk out. |
| `clinch-cage-escape` | core | **Getting off the cage.** Perceive the openings to turn, circle or walk out to the center when you're pinned. |
| `off-balance` | core | **Off-balancing.** Perceive when the opponent's weight is committed, and push, pull, snap or turn them to make them step or post. |
| `td-level-change` | core | **Level change.** Change level at the right moment and distance so the shot isn't telegraphed and doesn't run into a counter. |
| `td-shot` | core | **Shots.** Use singles and doubles that finish, with your head in a safe position to avoid the guillotine. |
| `td-trips` | important | **Trips and reaps.** Perceive weight on one leg in the clinch and take that support away. |
| `td-bodylock` | important | **Bodylock takedowns.** Lock the hips and off-balance the opponent to the mat (trips, mat returns), on the wall or in the open. |
| `td-throws` | later | **Throws.** Perceive when the opponent's momentum and grips allow a hip or upper-body throw (judo or Greco). |
| `td-cage-finish` | important | **Finishing at the cage.** Finish a takedown when the opponent is using the wall to stay standing. |
| `tdd-sprawl` | core | **Sprawl.** Perceive the level change early and move your hips back and down in time. |
| `tdd-frames` | important | **Frames and downblocks.** Use your hands, head and forearms to stop the shot before it reaches your hips. |
| `tdd-hips` | important | **Hips and leg defense.** Use hip position, the whizzer and freeing the leg once a leg or the hips are caught. |
| `chain-wrestling` | important | **Chain wrestling.** Turn the defender's reaction to your first attack into the next attack. |
| `getup-wall` | core | **Get-ups on the wall.** Use the wall, underhooks and posts to stand back up when you're taken down against the cage. |
| `getup-open` | core | **Get-ups in the open.** Create space and stand up without giving up your back or a re-shot. |
| `scramble` | core | **Scrambles.** In chaotic, half-finished positions, perceive the first chance to come out on top or on your feet. |
| `mat-return` | important | **Riding and mat returns.** Keep a rising opponent down, or bring them back to the mat once they're up. |

### 1.4 Ground, MMA-specific (15)

| id | Priority | Skill: the perception–action problem |
|---|---|---|
| `gnp-one-hand-free` | core | **One hand free.** Stay balanced and in control on top with a hand free and raised to strike (the house G&P principle: control comes first). |
| `gnp-guard-posture` | core | **Posture in guard.** Posture up inside the guard so that you can strike and the bottom player can't break you down. |
| `gnp-pass-to-strike` | important | **Passing to strike.** Pass into positions where you can free a hand right away, not just positions where you can pin. |
| `gnp-targets` | important | **Targets and range on top.** Make strike range and find open targets without giving up control. |
| `gnp-ride` | important | **Riding transitions.** Stay on top as the bottom player moves (half guard to mount, to the back, to turtle). |
| `gnp-turtle` | important | **Attacking the turtle.** Control a turtled or rising opponent (front headlock, back exposure) with strikes in mind. |
| `gnp-standing-over` | later | **Standing over a grounded opponent.** Manage range and legs (up-kicks) when you're standing over someone. |
| `bottom-guard-strikes` | core | **Guard against strikes.** Use distance or break posture so the top player can't free a hand and strike. |
| `bottom-tie-up` | important | **Tying up.** Trap the free hand, the wrists or the head to stop strikes and buy time. |
| `bottom-frames` | important | **Frames and space underneath.** Frame and move your hips to create space to recover guard or get up. |
| `bottom-sweep` | important | **Sweeps against a striking top player.** Perceive when the top player's weight is committed to a strike or a post, and reverse them. |
| `bottom-back-defense` | important | **Back defense with strikes.** Fight the hands, deny hooks and turn in or stand up when your back is taken. |
| `sub-guillotine` | important | **Guillotine off the shot.** Perceive an exposed head on a shot or get-up, and attack it, or avoid exposing your own. |
| `sub-back-take` | important | **Back take during the get-up.** Perceive a get-up that exposes the back and take it, or get up without exposing yours. |
| `sub-awareness` | later | **Submission safety in MMA.** Strike and pass without leaving your neck or an arm exposed (most of the detail links out to Slime Mold). |

### 1.5 MMA integration: transitions between phases (10)

| id | Priority | Skill: the perception–action problem |
|---|---|---|
| `int-strike-to-clinch` | core | **Strike to clinch.** Use strikes to cover the entry to a tie, or tie up when you're hurt or outranged. |
| `int-strike-to-td` | core | **Strike to takedown.** Use strikes, feints and the opponent's reactions to hide and time a level change. |
| `int-sprawl-strike` | important | **Sprawl and strike.** After stuffing a shot, choose between disengaging, striking or attacking the front headlock. |
| `int-clinch-exit` | important | **Leaving the clinch.** Break away with a strike, or punish the opponent as they break away. |
| `int-catch-kick-td` | important | **Caught kick to takedown.** Turn a caught kick into a takedown, or survive having your kick caught. |
| `int-td-to-control` | important | **Takedown to control.** Land the takedown in a position where you can free a hand right away. |
| `int-cage-mixed` | core | **The mixed wall fight.** Strikes, clinch and takedowns all happen at once against the cage. |
| `int-getup-strike` | important | **Getting up under strikes.** Stand up, separate and re-enter striking range without being hit or taken back down. |
| `int-phase-choice` | important | **Choosing your phase.** Perceive which phase favors you against this opponent and steer the fight there. |
| `int-knee-vs-shot` | later | **Knees against the shot** (opt-out, requires knees). Perceive a level change in time to meet it with a knee. |

### 1.6 Out of scope here (link to Slime Mold Grappling)

Not mapped or audited: pure submissions (chokes and joint locks other than the MMA-specific guillotine-off-the-shot and back-take-during-get-up), BJJ guard retention and sweeps without strikes, pure BJJ passing, leg locks, and gi grips. The `bjj-slime-mold` card covers these.

### 1.7 Totals

| Section | core | important | later | total |
|---|---|---|---|---|
| Cross-cutting | 8 | 6 | 1 | 15 |
| Striking | 13 | 8 | 3 | 24 |
| Clinch and wrestling | 13 | 8 | 1 | 22 |
| Ground (MMA) | 3 | 10 | 2 | 15 |
| MMA integration | 3 | 6 | 1 | 10 |
| **Total** | **40** | **38** | **8** | **86** |

---

## 2. Coverage audit: existing games

**Primary** means the base game's scoring or win condition directly rewards solving that problem. **Secondary** means the problem shows up regularly, but it isn't what the game scores. Variations and progressions are *not* counted, except where noted.

### 2.1 Game to skills

| Game slug | Primary | Secondary |
|---|---|---|
| `straights` | strike-straight, range | def-evade, def-block, def-redirect, counter, base-posture |
| `loops` | strike-looping | def-block, def-evade, range, base-posture |
| `loops-vs-straights` | strike-straight, strike-looping, def-block | range, def-evade, entries, exits, rhythm-timing, reading |
| `straights-and-teeps` | kick-teep, range, def-intercept | strike-straight, def-kick-catch, def-redirect, counter |
| `loops-and-round-kicks` | kick-round, strike-looping, def-kick-check | strike-level-mix, def-evade, def-kick-catch, base-posture |
| `kick-catch-return` | def-kick-catch, counter, reading | kick-round, kick-teep, def-kick-check, def-evade, def-redirect, hard-to-read, exits |
| `evade-block-redirect` | def-evade, def-block, def-redirect | composure, counter, def-kick-check |
| `sniper-with-shot` | entries, exits, strike-td-aware | td-level-change, reading, hard-to-read, counter, angles, phase-transitions |
| `make-em-bite` | feints, reading | hard-to-read, rhythm-timing |
| `clinch-knees` | strike-knee, clinch-inside-position, clinch-posture | hand-fight, off-balance |
| `pocket-elbows` | strike-elbow | hand-fight, composure |
| `off-the-wall` | clinch-cage-attack, clinch-cage-escape, clinch-underhooks | clinch-inside-position, cage-awareness, base-posture, off-balance |
| `level-change-tag` | td-level-change, tdd-sprawl, tdd-frames | td-shot, range, entries |
| `get-up` | getup-wall | mat-return, hand-fight, clinch-underhooks, base-posture |
| `one-hand-free` | gnp-one-hand-free | bottom-tie-up, bottom-sweep, bottom-frames, base-posture |
| `posture-up` | gnp-guard-posture, bottom-guard-strikes | gnp-one-hand-free, hand-fight |
| `pass-and-hold` | gnp-pass-to-strike | gnp-one-hand-free, bottom-frames, getup-open |
| `bjj-slime-mold` | (link out, excluded) | |

### 2.2 Coverage per skill

Status uses primary games only: **well** = 2 or more, **thin** = 1, **missing** = 0. The "After plan" column lists the new games from section 3 that train the skill as a primary; **S\*** marks a strong secondary.

| Skill | Pri. | Primary now | Secondary now | Status | After plan |
|---|---|---|---|---|---|
| **Cross-cutting** | | | | | |
| range | core | straights, straights-and-teeps | loops, loops-vs-straights, level-change-tag | well | (stop-sign S) |
| base-posture | core | none | straights, loops, loops-and-round-kicks, off-the-wall, get-up, one-hand-free | missing | calf-tax, scramble-starts |
| rhythm-timing | core | none | loops-vs-straights, make-em-bite | missing | high-low, tempo-thief |
| reading | core | kick-catch-return, make-em-bite | loops-vs-straights, sniper-with-shot | well | |
| hard-to-read | important | none | kick-catch-return, sniper-with-shot, make-em-bite | missing | tempo-thief, punch-to-shot |
| feints | important | make-em-bite | none | thin | tempo-thief |
| cage-awareness | core | none | off-the-wall | missing | cut-the-cage, hot-wall |
| space-cutoff | important | none | none | missing | cut-the-cage, striker-vs-wrestler |
| pressure-counter | important | none | none | missing | down-by-three, choose-your-fight |
| phase-transitions | core | none | sniper-with-shot | missing | get-up-hot, choose-your-fight |
| composure | core | none | evade-block-redirect, pocket-elbows | missing | recover-and-return, down-by-three |
| force-regulation | core | none | (contact rules in every game) | missing | light-hands, palms-down |
| energy-management | important | none | none | missing | down-by-three, choose-your-fight |
| recover-reset | important | none | none | missing | recover-and-return, get-up-hot |
| fight-iq-scoring | later | none | none | missing | (down-by-three S) |
| **Striking** | | | | | |
| strike-straight | core | straights, loops-vs-straights | straights-and-teeps | well | |
| strike-looping | core | loops, loops-vs-straights, loops-and-round-kicks | none | well | |
| kick-round | core | loops-and-round-kicks | kick-catch-return | thin | open-and-closed, catch-and-dump |
| kick-teep | core | straights-and-teeps | kick-catch-return | thin | stop-sign |
| kick-low | important | none | none (variation only) | missing | calf-tax, high-low |
| strike-knee | important | clinch-knees | none | thin | break-and-hit S\* (knees variant) |
| strike-elbow | later | pocket-elbows | none | thin | |
| strike-spinning | later | none | none | missing | |
| strike-level-mix | important | none | loops-and-round-kicks | missing | high-low, punch-to-shot S\* |
| def-evade | core | evade-block-redirect | straights, loops, loops-vs-straights, loops-and-round-kicks, kick-catch-return | thin | recover-and-return |
| def-block | core | loops-vs-straights, evade-block-redirect | straights, loops | well | |
| def-redirect | core | evade-block-redirect | straights, straights-and-teeps, kick-catch-return | thin | parry-and-pivot |
| def-intercept | important | straights-and-teeps | none | thin | stop-sign |
| def-kick-check | core | loops-and-round-kicks | kick-catch-return, evade-block-redirect | thin | calf-tax |
| def-kick-catch | important | kick-catch-return | straights-and-teeps, loops-and-round-kicks | thin | catch-and-dump |
| counter | core | kick-catch-return | straights, straights-and-teeps, evade-block-redirect, sniper-with-shot | thin | parry-and-pivot |
| stance-relationship | important | none | none | missing | open-and-closed, calf-tax S\* |
| stance-switch | later | none | none | missing | |
| angles | core | none | sniper-with-shot | missing | open-and-closed, cut-the-cage, parry-and-pivot |
| entries | core | sniper-with-shot | loops-vs-straights, level-change-tag | thin | stop-sign, strike-to-clinch |
| exits | core | sniper-with-shot | loops-vs-straights, kick-catch-return | thin | break-and-hit |
| combo-flow | important | none | none | missing | high-low, punch-to-shot |
| strike-cage | important | none | none | missing | cut-the-cage, hot-wall |
| strike-td-aware | core | sniper-with-shot | none | thin | punch-to-shot, striker-vs-wrestler S\* |
| **Clinch and wrestling** | | | | | |
| hand-fight | core | none | clinch-knees, pocket-elbows, get-up, posture-up | missing | hand-fight-tag, strike-to-clinch |
| clinch-inside-position | core | clinch-knees | off-the-wall | thin | hand-fight-tag |
| clinch-underhooks | core | off-the-wall | get-up | thin | underhook-wars |
| clinch-overhook | important | none | none | missing | underhook-wars, bodylock-battle S\*, finish-on-the-fence S\* |
| clinch-posture | core | clinch-knees | none | thin | underhook-wars |
| clinch-cage-attack | core | off-the-wall | none | thin | finish-on-the-fence, hot-wall |
| clinch-cage-escape | core | off-the-wall | none | thin | hot-wall |
| off-balance | core | none | clinch-knees, off-the-wall | missing | hand-fight-tag, underhook-wars |
| td-level-change | core | level-change-tag | sniper-with-shot | thin | shot-clock |
| td-shot | core | none | level-change-tag | missing | shot-clock, guillotine-tax |
| td-trips | important | none | none | missing | bodylock-battle, finish-on-the-fence S\*, catch-and-dump S\* |
| td-bodylock | important | none | none | missing | bodylock-battle, finish-on-the-fence S\* |
| td-throws | later | none | none | missing | |
| td-cage-finish | important | none | none | missing | finish-on-the-fence, hot-wall S\* |
| tdd-sprawl | core | level-change-tag | none | thin | shot-clock, sprawl-and-punish |
| tdd-frames | important | level-change-tag | none | thin | shot-clock S\*, striker-vs-wrestler S\* |
| tdd-hips | important | none | none | missing | bodylock-battle, finish-on-the-fence |
| chain-wrestling | important | none | none | missing | finish-on-the-fence, shot-clock |
| getup-wall | core | get-up | none | thin | wall-walk-race |
| getup-open | core | none | pass-and-hold | missing | scramble-starts, stand-and-return |
| scramble | core | none | none | missing | scramble-starts, sprawl-and-punish |
| mat-return | important | none | get-up | missing | stand-and-return, wall-walk-race |
| **Ground (MMA)** | | | | | |
| gnp-one-hand-free | core | one-hand-free | posture-up, pass-and-hold | thin | palms-down, keep-the-back |
| gnp-guard-posture | core | posture-up | none | thin | stand-in-guard |
| gnp-pass-to-strike | important | pass-and-hold | none | thin | stand-in-guard |
| gnp-targets | important | none | none (variations only) | missing | palms-down, land-and-lock |
| gnp-ride | important | none | none | missing | scramble-starts, keep-the-back |
| gnp-turtle | important | none | none | missing | sprawl-and-punish, stand-and-return S\*, guillotine-tax S\* |
| gnp-standing-over | later | none | none | missing | (stand-in-guard S) |
| bottom-guard-strikes | core | posture-up | none | thin | tie-up-or-get-up, stand-in-guard |
| bottom-tie-up | important | none | one-hand-free | missing | palms-down, tie-up-or-get-up |
| bottom-frames | important | none | one-hand-free, pass-and-hold | missing | tie-up-or-get-up, stand-in-guard S\* |
| bottom-sweep | important | none | one-hand-free | missing | tie-up-or-get-up, wall-walk-race |
| bottom-back-defense | important | none | none | missing | keep-the-back, stand-and-return S\* |
| sub-guillotine | important | none | none | missing | guillotine-tax, sprawl-and-punish S\* |
| sub-back-take | important | none | none | missing | stand-and-return, keep-the-back |
| sub-awareness | later | none | none | missing | (link out) |
| **MMA integration** | | | | | |
| int-strike-to-clinch | core | none | none | missing | strike-to-clinch, break-and-hit |
| int-strike-to-td | core | none | none | missing | punch-to-shot, striker-vs-wrestler |
| int-sprawl-strike | important | none | none | missing | sprawl-and-punish, striker-vs-wrestler |
| int-clinch-exit | important | none | none | missing | break-and-hit, get-up-hot |
| int-catch-kick-td | important | none | none (variations in kick-catch-return, loops-and-round-kicks) | missing | catch-and-dump, kick-catch-return progression S\* |
| int-td-to-control | important | none | none | missing | land-and-lock, catch-and-dump |
| int-cage-mixed | core | none | none | missing | hot-wall, get-up-hot |
| int-getup-strike | important | none | none | missing | stand-in-guard, get-up-hot |
| int-phase-choice | important | none | none | missing | choose-your-fight, striker-vs-wrestler |
| int-knee-vs-shot | later | none | none | missing | |

### 2.3 Summary

| | core (40) | important (38) | later (8) | all (86) |
|---|---|---|---|---|
| Well covered | 5 | 0 | 0 | 5 |
| Thin | 20 | 6 | 1 | 27 |
| Missing | 15 | 32 | 7 | 54 |

Main findings:
- **Striking basics are the strongest area.** Straight and looping strikes, blocking, range and reading are well covered. Kicks and most defenses rest on a single game each.
- **MMA integration is empty.** None of the 10 integration skills is a primary target of any game. `sniper-with-shot` touches strike/takedown integration from the defender's side only. This is the site's stated priority and its biggest gap.
- **Wrestling is thin.** There's no game where a takedown is actually finished, and no chain wrestling, scrambles, open-mat get-ups or overhooks.
- **On the ground, only the top player has games.** The bottom player's skills (tying up, frames, sweeps against strikes, back defense) appear only as secondary roles in top-control games.
- **Cross-cutting skills are mostly implicit.** Composure, force regulation, cage awareness, rhythm, phase transitions and energy management are never what a game scores.

---

## 3. Gap plan

**Target:** every core and important skill trained by at least 2 games as a primary or strong secondary (S\*). This takes **33 new games**: 30 full games and 3 layers that can be added onto any game (tempo-thief, light-hands, down-by-three, like Make 'Em Bite). 10 of the 33 are MMA-integration games.

**Wave 1 (28 games)** brings every **core** skill to 2 or more. **Wave 2 (5 games)**, marked with W2, finishes the important wrestling, ground and integration skills.

Unless a game says otherwise: no head contact (strikes go to the body, shoulders and legs, at touch or light contact); submissions only where the game names them; knees/elbows status is "n/a".

### 3.1 Striking (8)

| # | Game (slug) | Level | Weapons · K/E | Problem (one sentence) | Primary · S\* |
|---|---|---|---|---|---|
| 1 | **Calf Tax** (`calf-tax`) | foundation | punches, kicks · n/a | Attack your partner's lead leg with low and calf kicks while keeping your own base. The kicked player scores by checking, or by catching the kicker planted with a straight to the body. Alternate closed-stance and open-stance rounds. | kick-low, def-kick-check, base-posture · S\* stance-relationship |
| 2 | **Open & Closed** (`open-and-closed`) | foundation | punches, kicks · n/a | One orthodox and one southpaw. Score extra for landing while your lead foot is outside theirs, so the lead foot battle, the rear body kick and the angles show up. | stance-relationship, angles, kick-round |
| 3 | **High-Low** (`high-low`) | intermediate | punches, kicks · n/a | Three target bands (legs, body, chest/shoulders). An attack scores double when it lands on a different band from the strike before it, so you have to use one level to open another. | strike-level-mix, combo-flow, rhythm-timing, kick-low |
| 4 | **Tempo Thief** (`tempo-thief`, layer) | intermediate | inherits · n/a | Scores made by breaking rhythm (a pause, a half-beat, or a feint into a real attack) count double, and the partner scores for countering an attacker who stays on one beat. | rhythm-timing, hard-to-read, feints |
| 5 | **Cut the Cage** (`cut-the-cage`) | intermediate | punches, kicks · n/a | A pressures B toward the wall and scores body shots once B is within a step of it. B scores by striking and exiting on an angle along the wall. | space-cutoff, cage-awareness, strike-cage, angles |
| 6 | **Stop Sign** (`stop-sign`) | foundation | punches, kicks (knees optional) · variant: knee intercepts for knees players only, the base game uses jab and teep | A tries to walk B to a back line. B scores by intercepting the entry with a teep or jab before A reaches punching range. | def-intercept, kick-teep, entries |
| 7 | **Parry & Pivot** (`parry-and-pivot`) | foundation | punches, kicks · n/a | B only scores when a redirect leaves them on an angle off A's line, with a counter before A can turn. | def-redirect, angles, counter |
| 8 | **Recover & Return** (`recover-and-return`) | intermediate | punches, kicks, clinch (optional) · n/a | After any clean touch, the scorer gets a 3-second light flurry. The hit player scores by surviving it (evading, covering, or tying up if they grapple) and returning fire inside the window. | recover-reset, composure, def-evade |

### 3.2 Cross-cutting layers (2)

| # | Game (slug) | Level | Weapons · K/E | Problem | Primary · S\* |
|---|---|---|---|---|---|
| 9 | **Light Hands** (`light-hands`, layer) | foundation | inherits · inherits | Any game: the receiving partner calls each touch "good", "too light" or "too hard". Only "good" touches score, and "too hard" gives a point to the partner. | force-regulation |
| 10 | **Down by Three** (`down-by-three`, layer) | intermediate | inherits · inherits | Long rounds where one player starts 0–3 down and points in the last 30 seconds count double, so pacing, risk and composure all matter. | composure, energy-management, pressure-counter |

### 3.3 Clinch and wrestling (8)

| # | Game (slug) | Level | Weapons · K/E | Problem | Primary · S\* |
|---|---|---|---|---|---|
| 11 | **Hand Fight Tag** (`hand-fight-tag`) | foundation | clinch · n/a | Standing, no takedowns. Score by touching your partner's far hip, by holding inside wrist control or a two-on-one for 2 seconds, or by snapping them so they post or step. | hand-fight, clinch-inside-position, off-balance |
| 12 | **Underhook Wars** (`underhook-wars`) | foundation | clinch · n/a | Chest to chest in the open. The underhook player scores by turning the partner or taking the back. The overhook player scores by whizzering them off balance or breaking away clean. | clinch-underhooks, clinch-overhook, clinch-posture, off-balance |
| 13 | **Bodylock Battle** (`bodylock-battle`) W2 | intermediate | takedowns · n/a | A starts with a locked bodylock and scores with any trip or mat return. B scores by breaking the lock, getting a whizzer, or turning to face. | td-bodylock, td-trips, tdd-hips · S\* clinch-overhook |
| 14 | **Finish on the Fence** (`finish-on-the-fence`) W2 | intermediate | takedowns · n/a | A has a single leg or bodylock with B on the wall and must finish to the mat, chaining attacks as B uses the wall. B scores by freeing the leg or turning off the wall. | td-cage-finish, tdd-hips, chain-wrestling, clinch-cage-attack · S\* clinch-overhook, td-trips, td-bodylock |
| 15 | **Shot Clock** (`shot-clock`) | foundation | takedowns · n/a | One shot per exchange from open stance, with a live finish. If the first attack is stopped, a second attack within 3 seconds scores double, so the defender has to keep defending after the first sprawl. | td-shot, td-level-change, chain-wrestling, tdd-sprawl · S\* tdd-frames |
| 16 | **Scramble Starts** (`scramble-starts`) | foundation | takedowns, ground control · n/a | Start from a random half-finished position (sprawled on a turtle, single leg on the mat, both on knees). First to reach top with a hand free or standing and separated wins. | scramble, getup-open, gnp-ride, base-posture |
| 17 | **Stand & Return** (`stand-and-return`) | intermediate | takedowns, ground control · n/a | B starts seated or turtled in the open with A behind. B scores by standing and separating. A scores by bringing B back down (1) or taking the back with hooks (2). | getup-open, mat-return, sub-back-take · S\* gnp-turtle, bottom-back-defense |
| 18 | **Guillotine Tax** (`guillotine-tax`) | intermediate | takedowns, submission (guillotine) · n/a | A shoots. B scores by snapping into a guillotine grip held for 3 seconds without squeezing. A scores by finishing with their head in a safe position. A grip-only safety rule replaces the finish. | sub-guillotine, td-shot · S\* gnp-turtle |

### 3.4 Ground and pound (5)

| # | Game (slug) | Level | Weapons · K/E | Problem | Primary · S\* |
|---|---|---|---|---|---|
| 19 | **Palms Down** (`palms-down`) | foundation | ground strikes (open-palm touch) · n/a | The next step after One Hand Free. Top scores an open-palm touch to the chest or shoulders only if position holds through the touch. Bottom scores by trapping the free hand, sweeping or getting up. Force is called as in Light Hands. | gnp-targets, gnp-one-hand-free, force-regulation, bottom-tie-up |
| 20 | **Tie Up or Get Up** (`tie-up-or-get-up`) | foundation | ground control · n/a | A bottom-player game from mount, half guard and closed guard. Top keeps a hand free (no strikes). Bottom scores 1 for tying the free hand up for 3 seconds, 2 for re-guarding off a frame, 3 for a sweep or get-up. | bottom-tie-up, bottom-frames, bottom-guard-strikes, bottom-sweep |
| 21 | **Wall Walk Race** (`wall-walk-race`) | foundation | ground control · n/a | Bottom player's back is on the cage with the top player in their guard, hand free. Bottom scores by wall-walking up or sweeping. Top scores by bringing a rising bottom player back down. | getup-wall, bottom-sweep, mat-return |
| 22 | **Keep the Back** (`keep-the-back`) W2 | intermediate | ground control (palm touches as progression) · n/a | A has the back with a seatbelt and one hook and must keep it with a hand free. B scores by stripping hands, turning in, or standing. | bottom-back-defense, sub-back-take, gnp-ride, gnp-one-hand-free |
| 23 | **Stand in Guard** (`stand-in-guard`) | intermediate | ground control · n/a | Top stands in the bottom player's open guard and scores by passing to a hand-free hold or posturing for 3 seconds. Bottom scores by breaking posture, sweeping, or standing up and separating (body-only touch up-kicks are an optional progression). | gnp-guard-posture, gnp-pass-to-strike, bottom-guard-strikes, int-getup-strike · S\* bottom-frames |

### 3.5 MMA integration (10)

| # | Game (slug) | Level | Weapons · K/E | Problem | Primary · S\* |
|---|---|---|---|---|---|
| 24 | **Sprawl & Punish** (`sprawl-and-punish`) | intermediate | punches, takedowns, ground strikes (touch) · n/a | After stuffing a shot, the sprawler scores by disengaging to range with a body touch, or by holding a front headlock with a hand free. The shooter scores by recovering to stance or re-shooting. | int-sprawl-strike, tdd-sprawl, gnp-turtle, scramble · S\* sub-guillotine (subs variant) |
| 25 | **Land and Lock** (`land-and-lock`) W2 | intermediate | takedowns, ground strikes (palm touch) · n/a | A takedown only scores if, within 3 seconds of landing, the attacker reaches a hand-free position and lands a palm touch. The defender scrambles to stand. | int-td-to-control, gnp-targets |
| 26 | **Punch to Shot** (`punch-to-shot`) | intermediate | punches, kicks, takedowns · n/a | A must land or draw a reaction with a strike before a level change (hip touch, or a live shot for wrestlers). B has to defend strikes and shots from the same stance. | int-strike-to-td, combo-flow, strike-td-aware, hard-to-read · S\* strike-level-mix |
| 27 | **Strike to Clinch** (`strike-to-clinch`) | foundation | punches, kicks, clinch · n/a | A enters from striking range to a tie (collar, underhook or bodylock) without being touched. B scores body touches on the entry, or by framing out. | int-strike-to-clinch, entries, hand-fight |
| 28 | **Break & Hit** (`break-and-hit`) | intermediate | punches, kicks, clinch (knees optional) · variant: knees on the break score 2 for knees players; the base game uses punches and kicks only | From the clinch, either player can break. The breaker scores by landing a body strike on the exit, and the partner scores by striking on the break or re-clinching. | int-clinch-exit, exits, int-strike-to-clinch · S\* strike-knee |
| 29 | **Catch & Dump** (`catch-and-dump`) W2 | intermediate | kicks, punches, takedowns · n/a | A body-kicks. B scores by catching the kick and turning it into a takedown into a hand-free position. A scores by landing clean, or by freeing the leg and returning fire. | int-catch-kick-td, def-kick-catch, kick-round, int-td-to-control · S\* td-trips |
| 30 | **Hot Wall** (`hot-wall`) | intermediate | punches, kicks, clinch, takedowns (knees optional) · variant: no-knees base game, thigh and body knees for knees players | B's back is near the cage. Body strikes, clinch and takedowns are all live. B scores by getting to the center. A scores with a takedown or a 10-second pin with strike touches. | int-cage-mixed, clinch-cage-attack, clinch-cage-escape, strike-cage, cage-awareness · S\* td-cage-finish |
| 31 | **Get Up Hot** (`get-up-hot`) | intermediate | punches, clinch, takedowns, ground control · n/a | Like Get Up, but the round doesn't end on standing. Once B is up, A can strike to the body or re-shoot, so B has to stand, break away from the wall clinch and reach striking range safely. | int-getup-strike, int-clinch-exit, recover-reset, phase-transitions, int-cage-mixed |
| 32 | **Choose Your Fight** (`choose-your-fight`) | advanced | all at the agreed contact level · inherits | Each player secretly picks a "home phase" (striking, clinch or ground) where their points count double, and has to steer the fight there in 5-minute rounds. | int-phase-choice, phase-transitions, energy-management, pressure-counter |
| 33 | **Striker vs Wrestler** (`striker-vs-wrestler`) | intermediate | punches, kicks, takedowns · n/a | An asymmetric game. The striker scores only with body strikes and by keeping it standing. The wrestler scores only with takedowns, and can strike only to set them up, so it has to cut off space and disguise the shot. | int-phase-choice, int-sprawl-strike, int-strike-to-td, space-cutoff · S\* tdd-frames, strike-td-aware |

**Existing game tweak (no new game):** promote the "B can take the leg after a catch" progression in `kick-catch-return` to a named variation. It counts as an S\* for `int-catch-kick-td`.

### 3.6 Coverage after the plan

Every core and important skill reaches 2 or more games as a primary or S\*. Nearly all of them reach 2 or more as a primary. These rely on an S\*:
- clinch-overhook, td-trips, td-bodylock, td-cage-finish, tdd-frames
- gnp-turtle, bottom-frames, bottom-back-defense, sub-guillotine
- strike-knee, strike-level-mix, stance-relationship, int-catch-kick-td

The later skills (spinning, stance-switch, throws, standing-over, sub-awareness, knee-vs-shot, fight-iq-scoring) are left for a later pass. Knees vs the shot would be a "requires knees" game.

**Knees/elbows:** none of the 33 new games requires knees or elbows. Three have an optional knees variant: `stop-sign`, `break-and-hit` and `hot-wall`. Every base game is playable by players who don't train knees or elbows.

---

## 4. New lesson plans

Round structure follows the house default: beginners 3 minutes, intermediate 4–5 minutes, 1 minute rest, switch roles. Every lesson ends with a less constrained live round at the agreed contact level, with no head contact by default.

### L1. Angles and the low line (`angles-and-low-line`), striking, intermediate
- **Theme:** Stance relationships decide which lines and legs are open. Take an angle, and attack the leg that carries the weight.
- **Prerequisites:** Straights and loops, Kicks and defense.
- **Games:**
  1. `calf-tax`: the lead leg is a target. Base and checking come first.
  2. `open-and-closed`: change the stance relationship so the lead foot battle and the rear kick appear.
  3. `parry-and-pivot`: from a redirect to an angle to a counter, using the lines just discovered.
  4. `cut-the-cage`: take the angles to the wall. One player cuts off, the other uses the angles to escape.
- **Knees/elbows:** none.
- **Live:** 2 × 4 minutes of body and leg kickboxing at the wall. Optional Tempo Thief layer.
- **Feedback:** "Where was your lead foot when you scored? When did the wall start to matter?"
- **Variability:** switch partners every game, and make sure everyone plays an opposite-stance partner at least once.

### L2. Fight at the fence (`fight-at-the-fence`), MMA, intermediate
- **Theme:** The wall changes everything. Win the ties, then pin or escape when strikes and takedowns are live.
- **Prerequisites:** Off the Wall, Level Change Tag.
- **Games:**
  1. `hand-fight-tag`: win the hands before the ties.
  2. `underhook-wars`: underhook against overhook in open space.
  3. `off-the-wall` (existing): take it to the cage, no strikes.
  4. `hot-wall`: add body strikes and takedowns. The full mixed wall problem.
  5. `get-up-hot`: when the wall fight hits the mat, get up and get out.
- **Knees/elbows:** `hot-wall` has an optional knees variant. Players who don't train knees play the base game.
- **Live:** 2 × 5 minutes of MMA sparring starting at the wall, body-only strikes, light takedowns.
- **Feedback:** "What got you off the wall? What kept them there?"
- **Variability:** rotate partners by size. Play one round on a flat wall and one in a corner if your space has one.

### L3. Sprawl, scramble, stand (`sprawl-scramble-stand`), grappling and MMA, foundation to intermediate
- **Theme:** Takedown defense doesn't end with the sprawl. Win the scramble and get up without giving your back.
- **Prerequisites:** Level Change Tag.
- **Games:**
  1. `shot-clock`: live shots with chaining. The defender has to keep defending.
  2. `guillotine-tax`: a shot with a bad head position gets punished. The shooter learns where to put the head.
  3. `sprawl-and-punish`: after the sprawl, choose between disengaging and the front headlock.
  4. `scramble-starts`: begin in the messy positions those games produce.
  5. `stand-and-return`: the get-up problem in the open, with the back exposed.
- **Knees/elbows:** none.
- **Live:** 5 minutes of MMA grappling starting from a shot. Sprawling and standing up score, and top players score by holding with a hand free for 3 seconds.
- **Feedback:** "When did you know the shot was coming? What gave your back away?"
- **Variability:** change starting positions in Scramble Starts every round, and mix wrestlers with non-wrestlers.

### L4. From the shot to the pound (`shot-to-pound`), MMA and ground and pound, intermediate
- **Theme:** A takedown is only worth what you can do after it. Strike to shoot, land with a hand free, and from the bottom, tie up or get up.
- **Prerequisites:** Balance before you pound, Strikes meet takedowns.
- **Games:**
  1. `punch-to-shot`: hide the level change behind strikes.
  2. `land-and-lock`: the takedown only counts once you have a hand free.
  3. `palms-down`: hold position and land controlled touches. Force is called by the partner.
  4. `tie-up-or-get-up`: flip the focus to the bottom player's answers.
  5. `wall-walk-race`: the same problem with the cage behind the bottom player.
- **Knees/elbows:** none.
- **Live:** 2 × 5 minutes of MMA sparring with body-only strikes standing and open-palm touches on the ground. Add Light Hands throughout.
- **Feedback:** "What did you do in the first two seconds after landing? Bottom: what made them post?"
- **Variability:** alternate cage and open-mat rounds, and rotate partners so top players face both scramblers and holders.

Optional capstone for advanced groups: `strike-to-clinch` → `break-and-hit` → `catch-and-dump` → `striker-vs-wrestler` → `choose-your-fight` with the Down by Three layer.

---

## 5. Notes for implementation

- Consider replacing the loose `core` field in `data/games.js` (`straight`, `looping`, `evade`…) with `skills: { primary: [...], secondary: [...] }` using these ids. The site could then filter games by skill and show coverage.
- Layers (`make-em-bite`, `tempo-thief`, `light-hands`, `down-by-three`) could get a `layer: true` flag and render as add-on cards.
- Re-run this audit after the new games are written. Primaries should come from what the scoring actually rewards, not from what we hope emerges.
