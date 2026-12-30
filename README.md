# Spill Line

**Hands-free spatial emergency guidance for solo kitchen grease flare-ups — built for Snap SPECS.**

Built for **Learn AR with SPECS — Round 3** by Ying Zhang (solo entry, GitHub: `SCDO-MEL`), using **Codex CLI + CLAD (`ls-clad`) + Lens Studio 5.26 MCP**.

---

## What Spill Line Does

When cooking alone and a pan of oil suddenly flares up, the worst instincts happen in the first two seconds: grabbing a phone to search what to do, or reaching for water. **Spill Line** keeps both hands free and eyes locked on the stove by projecting calm, step-by-step spatial guidance directly onto the kitchen:

1. **Spatial Anchoring (`Placement`)**: Pinch twice to mark the stove burner and the metal lid on the counter (or tap **Skip placement** to load default spatial anchors immediately).
2. **Flare-up Trigger (`Ready`)**: Because this Lens Studio preview does not run live fire vision, a single **Flare-up** button stands in for the moment the pan ignites and spawns a virtual pan + animated flame prop at the stove anchor.
3. **Persistent Hazard Warning (`DO NOT POUR WATER`)**: A high-contrast, world-locked warning badge floats ~20 cm above the pan and remains visible across every active step.
4. **Step 1 — Smother the Fire (`Slide the lid over the pan`)**: If the lid is outside the wearer's field of view, a bright directional edge chevron (`LID >>>` / `<<< LID`) and a gentle spatial locator ping (`Assets/Sounds/SpillLine Gentle Locator Ping.wav`) guide the wearer toward the lid, then automatically hide the moment the lid enters view. One pinch on **Done** confirms.
5. **Step 2 — Cut the Heat (`Turn off the heat`)**: A pulsing burner-knob highlight appears in front of the stove while the `DO NOT POUR WATER` warning stays anchored above the pan. One pinch on **Done** confirms.
6. **Safe Completion & Reset (`Safe`)**: The Lens settles on a steady green **SAFE. KEEP LID ON UNTIL COOL** card with an emergency reminder (**If the fire spreads, get out and call 000**) and a **Replay** button that cleanly resets all state, props, warnings, and cues.

---

## Why It Belongs on SPECS Glasses

- **Hands stay free**: Both hands remain on the metal lid and the stove knob — never holding or unlocking a phone.
- **Eyes stay on the hazard**: Warnings and cues are anchored to the pan, lid, and burner in 3D space rather than pulling attention to a handheld screen.
- **Designed for additive optical displays**: Uses bright, solid, high-contrast unlit materials (red/amber/cyan/green) and short scannable directives — no dark backgrounds, no dense checklists, and only one action at a time.

---

## Project Structure

- `SpillLine.esproj` — Lens Studio 5.26 project configured for **SPECS**.
- `Assets/Scripts/`:
  - `SpillLineState.ts` — Deterministic 5-state machine (`Placement` → `Ready` → `Step1Lid` → `Step2Heat` → `Safe`).
  - `AnchorPlacement.ts` — Dual-pinch stove/lid anchor placement, `Skip placement`, and full `Replay` reset.
  - `PanPropController.ts` — Virtual pan, animated flame, lid slide transition, and pulsing burner-knob highlight.
  - `WarningBadge.ts` — World-locked `DO NOT POUR WATER` badge hovering above the stove anchor, always facing the wearer.
  - `DirectionalCue.ts` — Off-FOV directional chevron and periodic spatial audio ping that auto-hides when the lid enters view.
  - `SpillLineUI.ts` — Single-action UIKit step cards and button bindings.
  - `SpillLineSelfTest.ts` & `Tests/SpillLineLeafTests.ts` — 7-check state transition self-test and 6-criterion LEAF acceptance checklist.
- `devpost/design-brief.md` — Spatial design brief following the official `learn-specs` `plan-lens` template.
- `devpost/submission-copy.md` — Devpost Round 3 submission write-up.

---

## How to Open & Test in Lens Studio (No Physical Glasses Required)

1. Open `SpillLine.esproj` in **Lens Studio 5.25+** (built and verified on **5.26.0**).
2. Confirm TypeScript compiles with **0 errors** (`TypeScript compilation succeeded!`).
3. In **Preview 1** (Interactive Preview, e.g., `Evening Room`):
   - Pinch/click twice on the counter surface to place Stove and Lid anchors, or click **Skip placement**.
   - Click **Flare-up** to trigger the pan prop, animated flame, and `DO NOT POUR WATER` badge.
   - Right-click drag left to turn away from the lid and observe the `LID >>>` directional chevron and locator ping; turn back right and observe it disappear.
   - Click **Done** (Step 1 → Step 2 knob highlight) → click **Done** (Step 2 → Safe state) → click **Replay** to verify clean full reset.

---

## Safety Disclaimer

Spill Line is an **AR design prototype and educational spatial-guidance demo**, not a certified fire-safety device or fire-detection system. In a real kitchen fire, if flames spread beyond the pan, produce heavy smoke, or feel unsafe for any reason, **evacuate immediately and call your local emergency number (000 in Australia / 911 in the US)**.
