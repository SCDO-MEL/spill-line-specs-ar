import {SpillLineState} from "./SpillLineState"

@component
export class PanPropController extends BaseScriptComponent {
  @input state: SpillLineState
  @input stoveAnchor: SceneObject
  @input lidAnchor: SceneObject
  @input pan: SceneObject
  @input panBody: SceneObject
  @input panHandle: SceneObject
  @input flame: SceneObject
  @input lid: SceneObject
  @input knob: SceneObject
  private lidStart = new vec3(0, 0, 0)
  private lidTarget = new vec3(0, 0, 0)
  private elapsed = 0
  private phase = 0
  private flameScale = new vec3(1, 1, 1)
  private knobScale = new vec3(1, 1, 1)
  onAwake(): void { this.createEvent("OnStartEvent").bind(() => this.initialize()) }
  private initialize(): void {
    this.flameScale = this.flame.getTransform().getLocalScale()
    this.knobScale = this.knob.getTransform().getLocalScale()
    this.state.subscribe((s) => this.sync(s))
    this.sync(this.state.state)
    this.createEvent("UpdateEvent").bind((e) => this.update(e.getDeltaTime()))
  }
  private sync(s: string): void {
    const stove = this.stoveAnchor.getTransform().getWorldPosition()
    this.pan.getTransform().setWorldPosition(stove)
    this.panBody.getTransform().setWorldPosition(stove.add(new vec3(0, -3, 0)))
    this.panHandle.getTransform().setWorldPosition(stove.add(new vec3(0, 1, 28)))
    this.flame.getTransform().setWorldPosition(stove.add(new vec3(0, 11, 0)))
    this.knob.getTransform().setWorldPosition(stove.add(new vec3(0, -6, 22)))
    const active = s === "Step1Lid" || s === "Step2Heat" || s === "Safe"
    this.pan.enabled = active
    this.panBody.enabled = active
    this.panHandle.enabled = active
    this.flame.enabled = s === "Step1Lid"
    this.lid.enabled = s === "Step1Lid" || s === "Step2Heat" || s === "Safe"
    this.knob.enabled = s === "Step2Heat"
    if (s === "Placement" || s === "Ready") {
      this.lid.getTransform().setWorldPosition(this.lidAnchor.getTransform().getWorldPosition().add(new vec3(0, 11, 0)))
    }
    if (s === "Step1Lid") {
      this.lidStart = this.lid.getTransform().getWorldPosition()
      this.lidTarget = this.stoveAnchor.getTransform().getWorldPosition().add(new vec3(0, 10, 0))
      this.elapsed = 0
    } else if (s === "Step2Heat" || s === "Safe") {
      this.lid.getTransform().setWorldPosition(this.stoveAnchor.getTransform().getWorldPosition().add(new vec3(0, 10, 0)))
    }
  }
  private update(dt: number): void {
    this.phase += dt
    if (this.state.state === "Step1Lid") {
      this.elapsed = Math.min(1, this.elapsed + dt * 0.72)
      const t = this.elapsed * this.elapsed * (3 - 2 * this.elapsed)
      const p = vec3.lerp(this.lidStart, this.lidTarget, t)
      this.lid.getTransform().setWorldPosition(p)
      const sc = 0.9 + Math.sin(this.phase * 7) * 0.08
      this.flame.getTransform().setLocalScale(new vec3(this.flameScale.x * sc, this.flameScale.y * (1 + Math.sin(this.phase * 9) * 0.16), this.flameScale.z * sc))
    }
    if (this.knob.enabled) {
      const sc = 1 + Math.sin(this.phase * 4) * 0.12
      this.knob.getTransform().setLocalScale(new vec3(this.knobScale.x * sc, this.knobScale.y * sc, this.knobScale.z * sc))
    }
  }
  reset(): void { this.sync("Placement") }
}
