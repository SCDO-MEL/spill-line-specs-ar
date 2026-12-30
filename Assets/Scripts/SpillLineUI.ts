import {SpillLineState} from "./SpillLineState"
import {AnchorPlacement} from "./AnchorPlacement"
import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"

@component
export class SpillLineUI extends BaseScriptComponent {
  @input state: SpillLineState
  @input anchorPlacement: AnchorPlacement
  @input placementPanel: SceneObject
  @input readyPanel: SceneObject
  @input stepOnePanel: SceneObject
  @input stepTwoPanel: SceneObject
  @input safePanel: SceneObject
  @input placementButton: Button
  @input flareButton: Button
  @input doneOneButton: Button
  @input doneTwoButton: Button
  @input replayButton: Button
  private queuedState = "Placement"
  private showQueued = false
  onAwake(): void { this.createEvent("OnStartEvent").bind(() => this.initialize()) }
  private initialize(): void {
    const wait = this.createEvent("DelayedCallbackEvent")
    wait.bind(() => {
      this.placementButton.onTriggerUp.add(() => this.anchorPlacement.skipPlacement())
      this.flareButton.onTriggerUp.add(() => this.state.triggerFlareUp())
      this.doneOneButton.onTriggerUp.add(() => this.state.completeCurrentStep())
      this.doneTwoButton.onTriggerUp.add(() => this.state.completeCurrentStep())
      this.replayButton.onTriggerUp.add(() => this.anchorPlacement.resetPlacement())
      this.state.subscribe((s) => this.scheduleShow(s))
      this.scheduleShow(this.state.state)
    })
    wait.reset(0.25)
  }
  private scheduleShow(s: string): void {
    this.queuedState = s
    if (this.showQueued) return
    this.showQueued = true
    const wait = this.createEvent("DelayedCallbackEvent")
    wait.bind(() => { this.showQueued = false; this.show(this.queuedState) })
    wait.reset(0.3)
  }
  show(s: string): void {
    this.placementPanel.enabled = s === "Placement"
    this.readyPanel.enabled = s === "Ready"
    this.stepOnePanel.enabled = s === "Step1Lid"
    this.stepTwoPanel.enabled = s === "Step2Heat"
    this.safePanel.enabled = s === "Safe"
  }
}
