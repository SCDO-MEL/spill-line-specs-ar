# Spill Line

**Hands-free spatial emergency guidance for solo kitchen grease flare-ups — built for Snap SPECS.**

Built for **Learn AR with SPECS — Round 3** by Ying Zhang (solo entry, GitHub: `SCDO-MEL`), using **Codex CLI + CLAD (`ls-clad`) + Lens Studio 5.26 MCP** with the flagship **AEROLOCK AERO-FIRE HUD** spatial visual system.

---

## What Spill Line Does

When cooking alone and a pan of oil suddenly flares up, the worst instincts happen in the first two seconds: grabbing a phone to search what to do, or reaching for water. **Spill Line** keeps both hands free and eyes locked on the stove by projecting calm, unmistakable, aviation-grade spatial guidance directly onto the kitchen:

1. **Spatial Anchoring (`Placement`)**: A 12-tick violet (`#B26BFF`) tactical `STOVE` calibration reticle with precision crosshairs anchors the workspace. Pinch twice to mark the stove burner and the metal lid on the counter (or tap **Skip placement** to load default spatial anchors immediately).
2. **Flare-up Trigger (`Ready`)**: Because Lens Studio Preview does not run live fire vision, a single **Flare-up** button stands in for the moment the pan ignites — spawning a 3D PBR carbon-steel & brushed-titanium skillet, glowing burner coil, translucent cyan-rimmed titanium domed lid, and realistic multi-layered animated oil flame VFX at the stove anchor.
3. **Persistent Hazard Warning (`DO NOT POUR WATER`)**: A chamfered **AEROLOCK** tactical alert card with 45° red diagonal hazard stripes (`#FF2B2B`) locks in view and stays visible across every active emergency step.
4. **Step 1 — Smother the Fire (`SLIDE METAL LID OVER PAN`)**: High-visibility orange tactical HUD with directional `<<<<<` chevron guides. Whenever the lid is outside the wearer's field of view, a bright directional edge chevron (`LID >>>` / `<<< LID`) and a gentle spatial locator ping (`Assets/Sounds/SpillLine Gentle Locator Ping.wav`) guide the wearer toward the lid, then automatically hide the moment the lid enters view. One pinch on **Done** confirms and seals the lid over the pan, extinguishing the flame.
5. **Step 2 — Cut the Heat (`TURN OFF STOVE DIAL`)**: A glowing yellow (`#FFD60A`) rotary stove dial ring with a crisp pure-white pointer pulses in front of the stove while the `DO NOT POUR WATER` hazard card remains persistent. One pinch on **Done** confirms.
6. **Safe Completion & Reset (`Safe`)**: The Lens settles on a steady emerald (`#34E89E`) **KEEP LID ON UNTIL COOL** tactical card with a high-contrast `EMERGENCY 000` badge and a **Replay** button that cleanly resets all state, 3D props, warnings, and cues back to `Placement`.

---

## Visual System: AEROLOCK AERO-FIRE HUD

Designed specifically for **additive optical AR glasses**:
- **45° chamfered tactical HUD frames** with outer L-shaped corner lock brackets and a 4px left-side state energy bar (violet `#B26BFF` → orange → yellow `#FFD60A` → emerald `#34E89E`).
- **Strict red reservation**: Pure hazard red (`#FF2B2B`) with 45° diagonal chevron stripes is reserved exclusively for `DO NOT POUR WATER` and `EMERGENCY 000`.
- **High-contrast 3D PBR cookware**: Carbon-steel & brushed-titanium skillet, glowing burner ring, translucent cyan-rimmed titanium domed lid, illuminated yellow/white rotary stove dial, and realistic layered oil flame VFX.
- **Zero clutter**: Only one action and one large pinch target per step — no dense checklists, no overlapping buttons, and both hands stay free for the metal lid and burner knob.

---

## Project Structure

- `SpillLine.esproj` — Lens Studio 5.26 project configured for **SPECS**.
- `Assets/SpillLineV1/` — 3D PBR cookware props (`skillet_v1.glb`, `burner_v1.glb`, `lid_v1.glb`, `knob_v1.glb`), AEROLOCK HUD card textures & meshes, tactical reticle, and realistic multi-layer flame VFX.
- `Assets/Scripts/`:
  - `SpillLineState.ts` — Deterministic 5-state machine (`Placement` → `Ready` → `Step1Lid` → `Step2Heat` → `Safe`).
  - `AnchorPlacement.ts` — Dual-pinch stove/lid anchor placement, `Skip placement`, and full `Replay` reset.
  - `PanPropController.ts` — 3D cookware prop lifecycle, lid smothering transition, stove dial highlight, and flame VFX control.
  - `WarningBadge.ts` — Persistent world-locked `DO NOT POUR WATER` tactical hazard card.
  - `DirectionalCue.ts` — Off-FOV `LID >>>` / `<<< LID` directional chevron + spatial locator audio ping.
  - `SpillLineUI.ts` — State-driven AEROLOCK HUD cards and Spectacles UIKit pinch buttons.
  - `SpillLineSelfTest.ts` & `Tests/SpillLineLeafTests.ts` — 7-check state transition self-test and 6-criterion LEAF acceptance checklist.
- `devpost/design-brief.md` — Spatial design brief following the official `learn-specs` `plan-lens` template.
- `devpost/submission-copy.md` — Devpost Round 3 submission write-up.

---

## How to Open & Test in Lens Studio (No Physical Glasses Required)

1. Open `SpillLine.esproj` in **Lens Studio 5.25+** (built and verified on **5.26.0**).
2. Confirm TypeScript compiles with **0 errors** (`TypeScript compilation succeeded!`).
3. In **Preview 1** (Interactive Preview, e.g., `Evening Room`):
   - Pinch/click twice on the counter surface to place Stove and Lid anchors, or click **Skip placement**.
   - Click **Flare-up** to trigger the 3D skillet, realistic flame VFX, persistent `DO NOT POUR WATER` hazard card, and Step 1 AEROLOCK HUD.
   - Right-click drag left to turn away from the lid and observe the `LID >>>` directional chevron and spatial locator ping; turn back right and observe it vanish cleanly.
   - Click **Done** (Step 1 → Step 2 yellow stove dial highlight, lid sealed, flame extinguished) → click **Done** (Step 2 → Safe state with `EMERGENCY 000` note) → click **Replay** to verify clean full reset.

---

## Safety Disclaimer

Spill Line is an **AR design prototype and educational spatial-guidance demo**, not a certified fire-safety device or fire-detection system. In a real kitchen fire, if flames spread beyond the pan, produce heavy smoke, or feel unsafe for any reason, **evacuate immediately and call your local emergency number (000 in Australia / 911 in the US)**.
