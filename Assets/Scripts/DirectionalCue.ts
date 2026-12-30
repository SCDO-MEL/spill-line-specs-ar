import {SpillLineState} from "./SpillLineState"

@component
export class DirectionalCue extends BaseScriptComponent {
  @input state: SpillLineState
  @input cameraObject: SceneObject
  @input lidAnchor: SceneObject
  @input arrow: SceneObject
  @input arrowLabel: Text3D
  @input audioComponent: AudioComponent
  private phase = 0
  private pingTimer = 0
  private baseScale = new vec3(1, 1, 1)
  onAwake(): void { this.createEvent("OnStartEvent").bind(() => this.initialize()) }
  private initialize(): void {
    this.baseScale = this.arrow.getTransform().getLocalScale().uniformScale(0.55)
    this.state.subscribe((s) => { if (s !== "Step1Lid") this.hide() })
    this.createEvent("UpdateEvent").bind((e) => this.update(e.getDeltaTime()))
  }
  private hide(): void {
    this.arrow.enabled = false
    if (this.audioComponent && this.audioComponent.isPlaying()) this.audioComponent.stop(true)
    this.pingTimer = 0
  }
  private update(dt: number): void {
    if (this.state.state !== "Step1Lid") { this.arrow.enabled = false; return }
    this.phase += dt
    const ct = this.cameraObject.getTransform()
    const local = ct.getWorldRotation().invert().multiplyVec3(this.lidAnchor.getTransform().getWorldPosition().sub(ct.getWorldPosition()))
    const h = Math.atan2(local.x, -local.z) * 180 / Math.PI
    const v = Math.atan2(local.y, Math.sqrt(local.x * local.x + local.z * local.z)) * 180 / Math.PI
    const outside = local.z > 0 || Math.abs(h) > 33 || Math.abs(v) > 22
    this.arrow.enabled = outside
    if (!outside) { this.hide(); return }
    const right = h > 0 || (Math.abs(h) < 1 && local.x > 0)
    const yaw = right ? -10 : 10
    this.arrowLabel.text = right ? "LID  >>>" : "<<<  LID"
    const cameraRotation = ct.getWorldRotation()
    this.arrow.getTransform().setWorldPosition(ct.getWorldPosition().add(cameraRotation.multiplyVec3(new vec3(right ? 16 : -16, 8, -65))))
    this.arrow.getTransform().setWorldRotation(cameraRotation.multiply(quat.fromEulerAngles(0, yaw * Math.PI / 180, 0)))
    const q = 1 + Math.sin(this.phase * 5) * 0.08
    this.arrow.getTransform().setLocalScale(new vec3(this.baseScale.x * q, this.baseScale.y * q, this.baseScale.z * q))
    this.pingTimer += dt
    if (this.pingTimer > 2.8) {
      if (!this.audioComponent.isPlaying()) this.audioComponent.play(1)
      this.pingTimer = 0
    }
  }
}
