# Devpost Submission Copy — Spill Line (Learn AR with SPECS Round 3)

## Tagline
Hands-free spatial emergency guidance for solo kitchen grease flare-ups on Snap SPECS — powered by the AEROLOCK AERO-FIRE tactical AR HUD.

## Inspiration
When you are cooking alone and a pan of oil suddenly flares up, panic happens in the first two seconds. Reaching for your phone to search what to do pulls your eyes off the flame and occupies your hands; worse, a split-second mistake like pouring water onto burning oil can turn a small flare-up into a catastrophe. I wanted to build an AR experience that genuinely *needs* to live on glasses — putting one calm, unmistakable action directly onto the stove while keeping both hands free for the metal lid and the burner knob.

## What it does
**Spill Line** is a focused, single-scenario spatial overlay for Snap SPECS designed with an aviation-inspired **AEROLOCK AERO-FIRE HUD** visual system that guides a solo cook through a grease flare-up in two calm, hands-free steps:
- **Spatial Calibration (`Placement`)**: A 12-tick violet (`#B26BFF`) tactical `STOVE` reticle with precision crosshairs lets the wearer pinch twice to anchor the stove burner and metal lid (or tap **Skip placement** to load default anchors immediately).
- **Flare-up Simulation (`Ready`)**: Tapping **Flare-up** (standing in for real-world fire vision in Lens Studio Preview) spawns a 3D PBR carbon-steel & brushed-titanium skillet, glowing burner coil, cyan-rimmed translucent titanium domed lid, and realistic multi-layered animated oil flame VFX at the stove anchor.
- **Persistent Hazard Alert (`DO NOT POUR WATER`)**: A 45° chamfered tactical alert card with diagonal red hazard chevron stripes (`#FF2B2B`) locks in view and remains visible throughout every active emergency step.
- **Step 1 — Smother the Pan (`SLIDE METAL LID OVER PAN`)**: Displays a high-visibility orange AEROLOCK HUD card with `<<<<<` directional chevron cues. Whenever the lid is outside the wearer's field of view, a bright directional edge chevron (`LID >>>` / `<<< LID`) and a gentle spatial audio ping point toward the lid, then automatically vanish the moment the lid enters view.
- **Step 2 — Cut the Heat (`TURN OFF STOVE DIAL`)**: Confirming Step 1 with a single pinch on **Done** seals the metal lid over the skillet, extinguishes the flame, and highlights a glowing yellow (`#FFD60A`) rotary stove dial with a pure-white pointer while **DO NOT POUR WATER** stays persistent.
- **Safe Completion & Replay (`Safe`)**: Confirming Step 2 clears the hazard cues and displays a steady emerald (`#34E89E`) **KEEP LID ON UNTIL COOL** card with an `EMERGENCY 000` badge and a **Replay** button that cleanly resets the entire experience back to `Placement`.

## How we built it
Spill Line was planned, engineered, and visually refined end-to-end with coding agents using the **Learn AR with SPECS** workflow:
1. Structured the spatial moment, additive-display legibility rules, and 6 acceptance criteria in `devpost/design-brief.md` following the official `learn-specs` `plan-lens` template.
2. Built the Lens inside **Lens Studio 5.26** (`SPECS → Base Template`) using **Codex CLI + CLAD (`ls-clad`) + Lens Studio MCP** to author 6 modular TypeScript components (`SpillLineState`, `AnchorPlacement`, `PanPropController`, `WarningBadge`, `DirectionalCue`, `SpillLineUI`) and a spatial locator ping (`SpillLine Gentle Locator Ping.wav`).
3. Designed and iterated three distinct full-stack visual systems side by side before selecting our flagship **AEROLOCK AERO-FIRE HUD** — featuring 45° chamfered tactical frames with outer L-brackets, strict red reservation for life-safety alerts, 2x-supersampled unlit HUD textures for additive optical legibility, custom 3D PBR carbon-titanium cookware props (`.glb`), and realistic multi-layer oil flame VFX.
4. Verified all state transitions with a 7-assertion runtime self-test (`SpillLineSelfTest.ts`) and 6-item LEAF acceptance checklist (`SpillLineLeafTests.ts`), achieving 0 TypeScript errors and clean live Interactive Preview verification.

## Challenges we ran into
- **Additive display legibility & visual hierarchy**: Early primitive box-and-text overlays lacked depth and readability against bright kitchen walls. Upgrading to 2x-supersampled **AEROLOCK** chamfered HUD cards with L-brackets, strict color coding (violet → orange → yellow → emerald, reserving red strictly for `DO NOT POUR WATER` and `EMERGENCY 000`), and clean unlit alpha blending made every directive readable at a glance.
- **3D prefab material binding in Lens Studio**: Replacing procedural primitives with custom PBR `.glb` cookware required clean prefab re-instantiation with preserved local transforms so every material bound cleanly with zero missing textures.
- **Off-FOV directional cue tuning**: In a narrow glasses field of view, tuning the angular threshold (`> 33°`) and inward facing angle (`±10°`) made the `LID >>>` cue immediately readable when looking away and completely unobtrusive when facing the stove.
- **Component startup ordering**: UIKit `Button` trigger events initialize asynchronously after `OnStartEvent`; adding a short deferred binding in `AnchorPlacement` and `SpillLineUI` eliminated startup race conditions cleanly.

## Accomplishments that we're proud of
- **Zero-clutter aviation-grade emergency UX**: Every screen shows only one action and one large pinch target — no menus, no walls of text, no overlapping buttons, no phone required.
- **Real spatial awareness in Preview**: The off-FOV directional chevron and spatial audio ping dynamically respond to live head/camera rotation in Lens Studio Interactive Preview.
- **Flagship 3D visual craft**: Realistic multi-layer oil fire VFX, custom PBR carbon-steel & brushed-titanium cookware, and a cohesive AEROLOCK tactical HUD tailored for Snap SPECS.
- **Clean, reproducible agent-built architecture**: Zero TypeScript compile errors, zero runtime exceptions, and full end-to-end `Replay` reset.

## What we learned
Designing for AR glasses is the opposite of designing for a phone screen: restraint and optical clarity are everything. On an additive display during a high-stress moment, one persistent red hazard stripe, one chamfered directive card, and one peripheral directional cue outperform any multi-step checklist.

## What's next
- Integrate on-device vision/ML on physical SPECS hardware to recognize real stovetop flare-ups, metal lids, and burner knobs without manual anchor placement.
- Add voice confirmation ("Done" / "Next") alongside pinch gestures for moments when both hands are holding a heavy lid.
- Expand to additional solo-home micro-emergencies (minor scald cooling timer, circuit breaker locator) using the same calm, one-step-at-a-time AEROLOCK spatial grammar.

*(Safety disclaimer: Spill Line is an AR design prototype and educational demo, not a certified fire-safety device. If a real fire spreads, evacuate immediately and call emergency services.)*
