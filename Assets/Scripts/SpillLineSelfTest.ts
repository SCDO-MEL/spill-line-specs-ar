import {SpillLineState} from "./SpillLineState"

@component
export class SpillLineSelfTest extends BaseScriptComponent {
  @input runOnStart: boolean = false
  @input state: SpillLineState
  results: string[] = []
  onAwake(): void { this.createEvent("OnStartEvent").bind(() => { if (this.runOnStart) this.run() }) }
  run(): void {
    this.results = []
    this.state.replay()
    this.check(this.state.state === "Placement" && this.state.placementStep === 0, "replay resets placement")
    this.state.recordPlacementPinch()
    this.check(this.state.placementStep === 1 && this.state.state === "Placement", "first placement pinch")
    this.state.recordPlacementPinch()
    this.check(this.state.state === "Ready", "second placement pinch enters ready")
    this.state.triggerFlareUp()
    this.check(this.state.state === "Step1Lid", "flare enters step one")
    this.state.completeCurrentStep()
    this.check(this.state.state === "Step2Heat", "step one advances")
    this.state.completeCurrentStep()
    this.check(this.state.state === "Safe", "step two completes safely")
    this.state.replay()
    this.check(this.state.state === "Placement" && this.state.placementStep === 0, "replay returns to start")
    for (let i = 0; i < this.results.length; i++) console.log("SpillLineSelfTest " + this.results[i])
  }
  private check(ok: boolean, label: string): void { this.results.push((ok ? "PASS: " : "FAIL: ") + label) }
}
