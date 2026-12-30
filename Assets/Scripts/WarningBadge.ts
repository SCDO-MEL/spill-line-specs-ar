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
    if (origText) {
      const labelObj = global.scene.createSceneObject("WarningBadgeText")
      labelObj.setParent(this.badge)
      labelObj.layer = this.badge.layer
      const lt = labelObj.getTransform()
      lt.setLocalPosition(new vec3(0, 0, 1.5))
      lt.setLocalRotation(quat.quatIdentity())
      lt.setLocalScale(new vec3(1 / Math.max(1, this.baseScale.x), 1 / Math.max(1, this.baseScale.y), 1))
      const label = labelObj.createComponent("Component.Text3D") as Text3D
      label.text = origText.text || "DO NOT POUR WATER"
      label.size = 115
      label.extrusionDepth = 0.2
      label.horizontalAlignment = HorizontalAlignment.Center
      label.verticalAlignment = VerticalAlignment.Center
      if (origText.mainMaterial) {
        label.mainMaterial = origText.mainMaterial
      }
      origText.enabled = false
    }
    this.state.subscribe((s) => { this.badge.enabled = s === "Step1Lid" || s === "Step2Heat" })
    this.createEvent("UpdateEvent").bind((e) => {
      this.phase += e.getDeltaTime()
      const p = this.stoveAnchor.getTransform().getWorldPosition().add(new vec3(0, 22, 0))
      this.badge.getTransform().setWorldPosition(p)
      this.badge.getTransform().setWorldRotation(this.cameraObject.getTransform().getWorldRotation())
      const q = 1 + Math.sin(this.phase * 2) * 0.025
      this.badge.getTransform().setLocalScale(new vec3(this.baseScale.x * q, this.baseScale.y * q, this.baseScale.z * q))
    })
    this.badge.enabled = false
  }
}
