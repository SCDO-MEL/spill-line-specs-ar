/** LEAF acceptance checklist. Kept dependency-free until Leaf.lspkg is installed. */
export const SpillLineLeafTests = [
  {id:"spillline-placement",criterion:1,steps:["pinch at counter twice","verify stove and lid rings at pinch locations","verify Kitchen Ready and Flare-up"]},
  {id:"spillline-flare",criterion:2,steps:["trigger Flare-up","verify warning badge","verify only Step 1 panel and Done"]},
  {id:"spillline-direction",criterion:3,steps:["turn away from lid","verify edge cue and periodic ping","turn toward lid","verify cue and ping stop"]},
  {id:"spillline-step-two",criterion:4,steps:["complete Step 1","verify lid cue hidden","verify Step 2 and knob","verify warning remains"]},
  {id:"spillline-safe",criterion:5,steps:["complete Step 2","verify safe message, emergency line, Replay"]},
  {id:"spillline-replay",criterion:6,steps:["activate Replay","verify Placement panel","verify no warning, cue, or active props"]}
] as const
