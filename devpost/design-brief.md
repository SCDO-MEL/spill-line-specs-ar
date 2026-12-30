---
status: approved
---

# Design brief: Spill Line

<!-- Offline planning draft prepared for Ying Zhang (GitHub SCDO-MEL), solo entry, Learn AR with SPECS Round 3.
     Structure follows the official plan-lens template (challengepost/learn-specs, commit 5d8bc08).
     Values marked (default) were not chosen by Ying and can be changed.
     Values marked (proposed) are this draft's recommendations for Ying to confirm.
     The official plan-lens interview inside the Lens Studio project still has to be run at kickoff;
     this draft is the starting point for it, not a replacement. -->

## The one spatial moment

I'm alone in my kitchen and the pan of oil on the stove suddenly flares up. Instead of grabbing my phone to look up what to do, I keep my eyes on the pan and my hands free: a calm, high-contrast badge appears right above the pan saying **DO NOT POUR WATER**, and a soft ping plus a small arrow at the edge of my view points me to the metal lid on the counter beside the stove. I slide the lid over the pan, pinch once to confirm, turn the burner off, and the Lens ends on a steady green **SAFE. KEEP LID ON UNTIL COOL**, with a reminder to call 000 if the fire spreads.

## Why it belongs on glasses

- Uses: leaves your body free (hands stay on the lid and the burner knob, eyes stay on the fire); draws in the world (warnings sit on the pan, the lid and the knob, not on a screen); shares your view (the guidance is laid out around the stove the cook is already looking at).
- Why it's better than the phone or laptop version: in a flare-up both hands are busy and looking away costs seconds. A phone has to be picked up, unlocked and read, and it pulls your eyes off the pan. Glasses put the one next action where you are already looking, point you to a tool that is out of view, and never ask you to hold anything. A phone app would also be a checklist you read; Spill Line is a cue you follow.

## Product or overlay

- Type: overlay. The guidance responds to a real stove, a real pan and a real lid in the cook's own kitchen.
- What the real version would sense: a flame or flare-up on the stove (camera vision), and where the stove, the lid and the burner knob are.
- Stand-in for the preview: the Lens does not detect fire or objects. At the start, a small placement step lets the user pinch to mark where the stove is, then where the lid is (default). After that, one big button, **"Flare-up"**, stands in for the moment the pan catches fire. Everything after that button (the warning, the directional cue, the steps, the safe end state) is built for real. For the video, the preview can show a simple virtual pan with a small animated flame on the marked stove spot so the moment reads on screen (proposed); it is clearly a prop, not recognition.

## Where things live

- Where the user is looking during the main task: down and forward at the stove and the pan, about 0.7 to 1.0 m away, a little below eye level.
- Stove anchor: placed by the user at the start on the preview's floor/counter plane, real scale. A faint ring about 30 cm across marks the burner (default).
- Warning badge "DO NOT POUR WATER": floats about 20 cm above the pan, facing the user, roughly 30 cm wide and 10 cm tall (default). Bright amber/white text on a solid, light-edged panel so it stays readable on an additive display; never dark.
- Step card: one short line plus one big button, placed just to the side of the pan, about 25 cm to the right, at pan height plus 15 cm (default), so it does not cover the fire. About 28 cm wide (default).
- Lid marker: a pulsing ring on the spot where the user marked the lid, on the counter beside the stove.
- Directional cue: a small chevron at the left or right edge of the view, only while the lid is outside the view, plus a spatial ping from the lid's direction.
- Burner knob marker: a small ring on the front of the stove, shown only in the "turn off the heat" step.
- End state: the step card is replaced by a calm green "SAFE. KEEP LID ON UNTIL COOL" panel above the pan, with a smaller line "If the fire spreads, get out and call 000" and a "Replay" button.

## Hands and input

- Place the stove: pinch on the floor/counter plane where the stove is (default).
- Place the lid: pinch on the counter where the lid sits (default). A "Skip placement" option puts both at sensible default positions in front of the user, so the demo can start fast.
- Start the scenario: pinch the big "Flare-up" button.
- Confirm each step: pinch one big "Done" button on the step card. One action per step, same button every time.
- Replay: pinch "Replay" on the end panel to return to the start.
- Targets are big and highlight when aimed at.
- Voice (if any) and the button that does the same job: no voice. Messy or wet hands and a noisy kitchen make voice unreliable, and voice may not work in the preview. Every action is a pinch, which the mouse performs in Interactive Preview.

## When things show

- Placement markers: show at start, hide once the "Flare-up" button is pressed.
- "Flare-up" button: shows after placement, hides when pressed.
- Warning badge "DO NOT POUR WATER": shows the moment the flare-up starts and stays visible, smaller, through the whole scenario, because it is the one mistake that must not happen. It is the only element that persists.
- Step card: shows one step at a time. Step 1 "Slide the lid over the pan" with the lid cue; step 2 "Turn off the heat" with the knob marker; then the end state. Each step hides as soon as "Done" is pinched.
- Lid marker and directional cue: show only during step 1, hide when step 1 is confirmed.
- Knob marker: shows only during step 2, hides when step 2 is confirmed.
- End panel: shows after step 2 and stays until "Replay".
- If something needs attention out of view: the lid. A soft spatial ping from the lid's direction plus a small chevron at the edge of the view; both stop once the user turns toward the lid and it is in view.

## Done criteria

Each one can be checked in Lens Studio's preview.

1. At start, pinching the floor/counter twice places the stove ring and the lid ring where I clicked, and the "Flare-up" button appears.
2. Pinching "Flare-up" shows the "DO NOT POUR WATER" badge above the pan and exactly one step card, "Slide the lid over the pan", with its "Done" button.
3. When I look away so the lid ring is outside the view, a chevron appears at the edge of the view on the lid's side and a ping plays; when I turn back and the lid is in view, the chevron disappears.
4. Pinching "Done" on step 1 hides the lid cue and shows step 2, "Turn off the heat", with the knob marker; the "DO NOT POUR WATER" badge stays.
5. Pinching "Done" on step 2 replaces the step card with the green "SAFE. KEEP LID ON UNTIL COOL" panel, the "If the fire spreads, get out and call 000" line, and a "Replay" button.
6. Pinching "Replay" returns the Lens to the start with no leftover markers, badges or panels.

## Out of scope

- Detecting a real fire, smoke, pan, lid or stove with the camera.
- Voice commands.
- Custom or two-hand gestures.
- Other emergencies (scalds, cuts, choking). Spill Line covers one scenario, a grease pan flare-up, done completely (proposed).
- Remembering placement between sessions.
- Multiplayer or sharing.
- Any real emergency call or alert being sent.

## Risks and open questions

- Placement stand-in: the user marks the stove and lid by pinching. If that feels slow in the video, use "Skip placement" with default positions (open question for Ying).
- Preview room: Round 1 judges asked for Lenses that augment the real room rather than simulate a new one. The preview is a simulated room, so the video should frame it as the kitchen counter/floor plane at real scale and avoid building a fake virtual kitchen around it.
- Directional audio in a screen recording depends on the recording capturing system audio; if spatial direction is hard to hear, the edge chevron must carry the cue on its own.
- Feel unproven: comfort of the badge and step card during real stress, real hand tracking with a lid in hand, and whether the ping is calming rather than alarming can only be judged on real glasses.
- Safety wording: the steps follow widely published grease-fire advice (never use water; cover with a metal lid or baking tray; turn off the heat; leave covered until cool). Ying should confirm the exact wording before recording.

## Build notes for CLAD

- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.

## After the build: judge it

This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 2 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources

<!-- Round 3 note: the official template says "under 3 minutes" (Round 2 limit). Round 3 requires a video of less than 2 minutes, so item 7 above says under 2 minutes. -->

---

## Appendix A: Build plan (scene, scripts, milestones)

Target: Lens Studio 5.25 or later (5.26 current), SPECS > Base Template, built by a coding agent through CLAD and the Lens Studio MCP. All sizes in centimeters.

### Scene hierarchy (proposed)

```
SpillLine (root)
├── Placement
│   ├── PlacementPrompt        "Pinch where your stove is" / "Pinch where the lid is"
│   ├── StoveRing              faint ring, 30 cm
│   ├── LidRing                pulsing ring on the counter
│   └── SkipPlacementButton    SIK button
├── FlareUpButton              big SIK button, "Flare-up" (stand-in)
├── PanProp                    simple pan + small animated flame, on StoveRing (visual prop only)
├── WarningBadge               "DO NOT POUR WATER", above the pan
├── StepCard                   one line + one big "Done" SIK button
├── DirectionCue
│   ├── EdgeChevron            screen/view-edge arrow toward the lid
│   └── LidPing                spatial audio at the lid position
├── KnobMarker                 ring on the stove front
├── EndPanel                   "SAFE. KEEP LID ON UNTIL COOL" + 000 line + "Replay" SIK button
└── SpillLineController        state machine
```

### Scripts (TypeScript, proposed)

- `SpillLineController.ts`: states `Placing`, `Ready`, `Step1Lid`, `Step2Heat`, `Safe`. Owns transitions, shows and hides each group, handles Replay.
- `PlacementController.ts`: two pinch placements on the floor/counter plane, or default positions via Skip.
- `DirectionCue.ts`: each frame, checks whether the lid ring is inside the camera view; shows the edge chevron on the correct side and plays the ping at intervals while it is outside; hides both when it is in view.
- `StepCard.ts`: sets the step text and wires the single "Done" button.
- `AudioCues.ts`: ping, soft confirm tick, calm end tone. Original or generated sounds only.

### Dependencies

- Spectacles Interaction Kit (SIK) for pinch/click on buttons and placement.
- UI Kit for buttons and panels.
- Lens Studio audio for the spatial ping.

### Milestones

1. Basic flow: Flare-up button, warning badge, step 1, step 2, safe end, replay, all with default positions. LEAF tests for done criteria 2, 4, 5, 6.
2. Placement: pinch to place stove and lid, Skip placement. LEAF test for done criterion 1.
3. Directional cue: edge chevron and spatial ping when the lid is out of view. LEAF test or manual check for done criterion 3.
4. Polish: pan prop and flame, calm motion, readable light colors, timing, sound levels.
5. Review against "After the build: judge it", fix with design notes, then record.

## Appendix B: Demo video storyboard (under 2 minutes, target about 1:45)

YouTube, public, English voiceover in Ying's own words, real screen recording of Lens Studio Interactive Preview, no slides, no copyrighted music, no third-party trademarks. Judges do not run the project, so the video has to show the whole experience.

| Time | On screen | Voiceover idea (say it in your own words) |
|---|---|---|
| 0:00–0:08 | Live preview: the pan flares, the "DO NOT POUR WATER" badge appears above it. | "When a pan catches fire, the instinct is to grab water. That's the worst thing you can do." |
| 0:08–0:25 | Badge stays; edge chevron and ping point to the lid; user turns, sees the lid ring. | "Spill Line is a glasses guide for cooking alone. It keeps your eyes on the pan and your hands free, and tells you the one next thing to do." |
| 0:25–0:30 | Title card over the live preview: "Spill Line". | "Here's how it works." |
| 0:30–0:45 | Start of the Lens: pinch to place the stove, pinch to place the lid (or Skip), "Flare-up" button pressed. | "I mark where my stove and lid are. In the preview, this button stands in for the moment the pan flares." |
| 0:45–1:10 | Step 1: look away, chevron and ping; turn to the lid; pinch "Done". | "It points me to the lid without me looking for a screen. One pinch, and I'm on to the next step." |
| 1:10–1:25 | Step 2: knob marker, "Turn off the heat", pinch "Done". | "Turn off the heat. Only one instruction at a time." |
| 1:25–1:40 | End state: "SAFE. KEEP LID ON UNTIL COOL", 000 line, Replay. | "And it tells me when it's safe, and to leave the lid on until it cools." |
| 1:40–1:48 | Replay returns to start; short closing shot of the safe state. | "It's a training and calm-cue aid, not a replacement for emergency services. If a fire spreads, get out and call 000." |

Keep the first 30 seconds on the Lens itself and the problem, with the preview visible the whole time.

## Appendix C: Safety disclaimer

Spill Line is an educational and training aid that shows calm spatial cues. It is not a replacement for emergency services. If a fire spreads or anyone is hurt, get out and call 000 (Australia) or 911 (US). The Lens does not detect fire and does not contact anyone.

## Appendix D: How this maps to judging (Round 3)

- **Design** (complete, coherent product experience): one scenario from start to a clear safe end state, progressive disclosure, one focal point per step, placement and replay included.
- **Innovation / Idea**: emergency guidance that lives on the stove and the tools around it, with a directional cue to something outside the view, aimed at the most common panic mistake in a grease fire.
- **Presentation**: a sub-2-minute live preview recording that shows the problem, who it is for, and the full flow end to end, in a personal voice.
