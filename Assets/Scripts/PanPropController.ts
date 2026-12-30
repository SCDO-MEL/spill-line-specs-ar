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
    const tilt = quat.fromEulerAngles(0.18, 0.35, 0)
    this.pan.getTransform().setWorldPosition(stove)
    this.panBody.getTransform().setWorldPosition(stove)
    this.panBody.getTransform().setWorldRotation(tilt)
    this.panHandle.getTransform().setWorldPosition(stove.add(new vec3(0, 1, 24)))
    this.flame.getTransform().setWorldPosition(stove.add(new vec3(0, 9.5, 0)))
    this.knob.getTransform().setWorldPosition(stove.add(new vec3(18, -2, 20)))
    this.knob.getTransform().setWorldRotation(quat.fromEulerAngles(0.65, -0.15, 0))
    const active = s === "Ready" || s === "Step1Lid" || s === "Step2Heat" || s === "Safe"
    this.pan.enabled = active
    this.panBody.enabled = active
    this.panHandle.enabled = false
    this.flame.enabled = s === "Step1Lid"
    this.lid.enabled = active
    this.knob.enabled = s === "Step2Heat"
    if (s === "Placement" || s === "Ready") {
      this.lid.getTransform().setWorldPosition(this.lidAnchor.getTransform().getWorldPosition().add(new vec3(0, 1.0, 0)))
      this.lid.getTransform().setWorldRotation(quat.fromEulerAngles(0.18, -0.25, 0))
    }
    if (s === "Step1Lid") {
      this.lidStart = this.lidAnchor.getTransform().getWorldPosition().add(new vec3(0, 7.5, 0))
      this.lid.getTransform().setWorldPosition(this.lidStart)
      this.lid.getTransform().setWorldRotation(tilt)
      this.lidTarget = stove.add(new vec3(0, 5.6, 0))
      this.elapsed = 0
    } else if (s === "Step2Heat" || s === "Safe") {
      this.lid.getTransform().setWorldPosition(stove.add(new vec3(0, 5.6, 0)))
      this.lid.getTransform().setWorldRotation(tilt)
    }
  }
  private update(dt: number): void {
    this.phase += dt
    if (this.state.state === "Step1Lid") {
      this.elapsed = Math.min(1, this.elapsed + dt * 0.45)
      // Gentle hover slide: pause briefly on side then glide partway so user clearly sees lid sliding toward flame
      const t = this.elapsed * this.elapsed * (3 - 2 * this.elapsed) * 0.62
      const p = vec3.lerp(this.lidStart, this.lidTarget, t)
      this.lid.getTransform().setWorldPosition(p)
      const sx = 0.94 + Math.sin(this.phase * 8.5) * 0.08
      const sy = 0.92 + Math.sin(this.phase * 11.3) * 0.14
      this.flame.getTransform().setLocalScale(new vec3(this.flameScale.x * sx, this.flameScale.y * sy, this.flameScale.z * sx))
    }
    if (this.knob.enabled) {
      const sc = 1 + Math.sin(this.phase * 4.5) * 0.08
      this.knob.getTransform().setLocalScale(new vec3(this.knobScale.x * sc, this.knobScale.y * sc, this.knobScale.z * sc))
    }
  }
  reset(): void { this.sync("Placement") }
}
