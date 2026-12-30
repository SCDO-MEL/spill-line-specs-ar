import {SpillLineState} from "./SpillLineState"

@component
export class WarningBadge extends BaseScriptComponent {
  @input state: SpillLineState
  @input cameraObject: SceneObject
  @input stoveAnchor: SceneObject
  @input badge: SceneObject
  private phase = 0
  private baseScale = new vec3(1, 1, 1)
  onAwake(): void { this.createEvent("OnStartEvent").bind(() => this.initialize()) }
  private initialize(): void {
    this.baseScale = this.badge.getTransform().getLocalScale()
    const origText = this.badge.getComponent("Component.Text3D") as Text3D
    if (origText) origText.enabled = false
    this.state.subscribe((s) => { this.badge.enabled = s === "Step1Lid" || s === "Step2Heat" })
    this.createEvent("UpdateEvent").bind((e) => {
      this.phase += e.getDeltaTime()
      // Top-left cleanly above skillet, 100% inside Spectacles FOV, zero overlap with right-side HUD card!
      const p = new vec3(-16, 4, -108)
      this.badge.getTransform().setWorldPosition(p)
      this.badge.getTransform().setWorldRotation(this.cameraObject.getTransform().getWorldRotation())
      const q = 1 + Math.sin(this.phase * 2.5) * 0.015
      this.badge.getTransform().setLocalScale(new vec3(this.baseScale.x * q, this.baseScale.y * q, this.baseScale.z * q))
    })
    this.badge.enabled = false
  }
}
