# Devpost Submission Copy — Spill Line (Learn AR with SPECS Round 3)

## Tagline
Hands-free spatial emergency guidance for solo kitchen grease flare-ups on Snap SPECS.

## Inspiration
When you are cooking alone and a pan of oil suddenly flares up, panic happens in the first two seconds. Reaching for your phone to search what to do pulls your eyes off the flame and occupies your hands; worse, a split-second mistake like pouring water onto burning oil can turn a small flare-up into a catastrophe. I wanted to build an AR experience that genuinely *needs* to live on glasses — putting one calm, unmistakable action directly onto the stove while keeping both hands free for the metal lid and the burner knob.

## What it does
**Spill Line** is a focused, single-scenario spatial overlay for Snap SPECS that guides a solo cook through a grease flare-up in two calm, hands-free steps:
- **Spatial Anchoring**: Pinch twice to mark the stove and the metal lid on the counter (or tap **Skip placement** to test immediately with default anchors).
- **Flare-up Simulation**: Tap **Flare-up** (standing in for real-world fire detection in Lens Studio Preview) to spawn a virtual pan and animated flame at the stove anchor.
- **Persistent Hazard Warning**: A bright, high-contrast **DO NOT POUR WATER** badge locks 20 cm above the pan and stays visible throughout the emergency.
- **Step 1 — Smother the Pan**: Displays **Slide the lid over the pan**. Whenever the lid is outside the wearer's field of view, a directional edge chevron (`LID >>>` / `<<< LID`) and a gentle spatial audio ping point toward the lid, then automatically vanish as soon as the lid enters view.
- **Step 2 — Cut the Heat**: Once Step 1 is confirmed with a single pinch on **Done**, a pulsing highlight marks the stove knob (**Turn off the heat**) while **DO NOT POUR WATER** remains anchored above the pan.
- **Safe Completion & Replay**: Confirming Step 2 clears the hazard cues and displays a steady green **SAFE. KEEP LID ON UNTIL COOL** panel with an emergency escalation line (**If the fire spreads, get out and call 000**) and a **Replay** button that resets the entire experience cleanly.

## How we built it
Spill Line was planned and built end-to-end with coding agents using the **Learn AR with SPECS** workflow:
1. Structured the spatial moment, additive-display legibility rules, and 6 acceptance criteria in `devpost/design-brief.md` following the official `learn-specs` `plan-lens` template.
2. Built the Lens inside **Lens Studio 5.26** (`SPECS → Base Template`) using **Codex CLI + CLAD (`ls-clad`) + Lens Studio MCP** to author 6 modular TypeScript components (`SpillLineState`, `AnchorPlacement`, `PanPropController`, `WarningBadge`, `DirectionalCue`, `SpillLineUI`), custom unlit high-contrast materials, procedural 3D props, and a spatial locator ping (`SpillLine Gentle Locator Ping.wav`).
3. Verified all state transitions with a 7-assertion runtime self-test (`SpillLineSelfTest.ts`), aligned with a 6-item LEAF acceptance checklist (`SpillLineLeafTests.ts`), and tested every interaction live in Lens Studio Interactive Preview (`Evening Room`).

## Challenges we ran into
- **Additive display & 3D text legibility**: Early builds placed `Text3D` directly on a scaled box backing (`30 × 7 × 1`), stretching the warning text and clipping it behind the panel. Separating the label onto a clean, inversely scaled forward child object made **DO NOT POUR WATER** razor-sharp from any angle.
- **Off-FOV directional cue tuning**: In a narrow glasses field of view, a steep yaw angle made the edge chevron nearly edge-on. Tuning the angular threshold (`> 33°`) and inward facing angle (`±10°`) made the `LID >>>` cue immediately readable when looking away and completely unobtrusive when facing the stove.
- **Component startup ordering**: UIKit `Button` trigger events initialize asynchronously after `OnStartEvent`; adding a short deferred binding in `AnchorPlacement` and `SpillLineUI` eliminated startup race conditions cleanly.

## Accomplishments that we're proud of
- **Zero-clutter emergency UX**: Every screen shows only one action and one large pinch target — no menus, no walls of text, no phone required.
- **Real spatial awareness in Preview**: The off-FOV directional chevron and audio ping dynamically respond to live head/camera rotation in Lens Studio Interactive Preview.
- **Clean, reproducible agent-built architecture**: Zero TypeScript compile errors, zero runtime exceptions, and full end-to-end `Replay` reset.

## What we learned
Designing for AR glasses is the opposite of designing for a phone screen: restraint is everything. On an additive optical display in a stressful moment, one bright world-locked warning and one directional cue at the edge of vision outperform any multi-step checklist.

## What's next
- Integrate on-device vision/ML on physical SPECS hardware to recognize real stovetop flare-ups, metal lids, and burner knobs without manual anchor placement.
- Add voice confirmation ("Done" / "Next") alongside pinch gestures for moments when both hands are holding a heavy lid.
- Expand to additional solo-home micro-emergencies (minor scald cooling timer, circuit breaker locator) using the same calm, one-step-at-a-time spatial grammar.

*(Safety disclaimer: Spill Line is an AR design prototype and educational demo, not a certified fire-safety device. If a real fire spreads, evacuate immediately and call emergency services.)*
