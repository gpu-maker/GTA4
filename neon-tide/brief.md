# Game Brief: Neon Tide

## In your words
"Take this and this to remake GTA6" (with the Jolt Physics source and Claude Code Game Studios attached).
After play: "No make it GTA 6 themed" — re-themed to an original sunny, neon, tropical coast city (Costa Palma); no GTA names, logo, places, characters or art.
After play: "Make it have endless like GTA 5" — endless free roam: no win or game-over screen, ranks every $5,000, a day-night clock, career saved in the browser.
Rebuilt as an ORIGINAL open-world driving game in the same genre: no Rockstar names, city, characters, story or art.

**Pitch:** A night courier in the fictional beach city of Costa Palma jacks any car on the street and runs hot parcels across a Jolt-simulated city while Coast Patrol cruisers try to box them in. *(provisional)*

**Genre:** open-world driving / crime sandbox *(inferred (strong))*

**Controls:** WASD or arrows to drive or walk · Space handbrake · E get in / out of a car · R flip the car upright · P pause · M mute *(provisional)*

**Question:** Is weaving a physics car through a living harbor city under a rising heat meter fun for ten minutes?

**Hooks:** Hot parcels: carrying one raises heat every second, so every delivery is a trade between the fast road and the quiet road. Cops are real Jolt vehicles that ram and pin you; you are busted only when pinned, never shot. *(provisional)*

**Intent:** payoff builds (provisional)

## Look and references
- Look: low-poly 3D at sunset. Magenta-to-orange sky, turquoise sea with yachts, pastel art-deco blocks (pink, mint, peach, lavender) with neon roof bands and vertical neon signs, palm-lined streets, a beachfront with umbrellas and lifeguard towers. Patrol cruisers are navy and white with a red/blue light bar. Signature detail: the town's windows glow on, block by block, as the run goes on. Every figure modelled, never emoji. *(provisional)*
- References: the open-world driving genre (values only: chase-cam distance, a city of ~8x8 blocks, 3-strike fail). No layout, names or art from any one game. *(guessed)*
- View: 3D · Camera: chase camera behind and above the car; closer behind the runner on foot.

## First minute
You stand by a parked sedan on Quay Street. "E: take car" shows. You get in; the car leans on Jolt springs as you pull off. A green beacon on the minimap marks a pay phone two blocks away. Drive into its ring: a parcel is loaded, a blue drop ring appears and a timer starts. The heat bar starts creeping up. You make the drop and see the cash land.

## Challenge
Job 1 is gentle (low heat rate, roomy timer). From job 2 the parcel's heat rate rises and the timer tightens; at 25 heat the first cruiser spawns and chases, another every 25 heat (max 4). Crashing into traffic or a cruiser, or jacking a car in sight of a cop, spikes heat. If a cruiser keeps you pinned (slow, near a cop) for 2.5 s you are BUSTED: lose 30% of your cash and the parcel. Three busts ends the run. Losing the cops (no cruiser within 70 m for 4 s) lets heat drain.

## Core loop
- Find a pay phone → take a hot parcel → choose a route to the drop under a timer while heat rises
- Get paid more for higher heat → lose the cops → next, harder job

## Goal & fail state
- Endless: no win and no game over. Climb a rank every $5,000; a bust costs 30% of cash and the parcel.

## Features
- [x] Jolt WheeledVehicleController cars (sedan, van, coupe, cruiser) with suspension, auto gearbox, handbrake
- [x] On-foot runner; get in / out of any car
- [x] Procedural harbor grid city with docks, cranes, ramps and lit windows
- [x] AI traffic driving lanes
- [x] Heat meter, Coast Patrol cruisers that chase and pin, busted rule
- [x] Pay-phone courier jobs with timer and ramping difficulty
- [x] HUD: cash, heat, busts, timer, speed, minimap

## Your systems
- driving physics (Jolt) · in the slice
- open city · in the slice
- police / heat · in the slice
- missions · thin stand-in

## Keep
-

## Avoid
- Any GTA name, character, city, logo, story or art; weapons and violence against people (provisional)

## Out of scope
- Story missions, pedestrians crowds, weapons, interiors, radio stations, multiplayer, save games — later

## Build order
1. City + one drivable Jolt car + on-foot get in/out
2. Traffic + jobs + heat + cruisers + busted
3. HUD, minimap, audio, figures scene
