import {SpillLineState} from "./SpillLineState"
import {IK as SIK} from "InteractionKit.lspkg/IK"
import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"

@component
export class AnchorPlacement extends BaseScriptComponent {
  @input state: SpillLineState
  @input cameraObject: SceneObject
  @input stoveAnchor: SceneObject
  @input lidAnchor: SceneObject
  @input stoveMarker: SceneObject
  @input lidMarker: SceneObject
  @input skipButton: SceneObject
  @input stoveMarkerButton: Button
  @input lidMarkerButton: Button
  @input placementSurface: SceneObject
  @input placementSurfaceButton: Button
  private placementLocked = false
  private readonly defaultStove = new vec3(-14, -27, -108)
  private readonly defaultLid = new vec3(22, -27, -104)

  onAwake(): void {
    this.createEvent("OnStartEvent").bind(() => {
      this.hidePlacementVisuals()
      const wait = this.createEvent("DelayedCallbackEvent")
      wait.bind(() => this.initialize())
      wait.reset(0.25)
    })
    // UIKit restores its button visuals when placement objects are re-enabled.
    // Keep those visuals hidden before rendering, including after every Replay.
    this.createEvent("LateUpdateEvent").bind(() => this.hidePlacementVisuals())
  }
  private hidePlacementVisuals(): void {
    this.hideButtonCircleVisuals(this.stoveMarker)
    this.hideButtonCircleVisuals(this.lidMarker)
    this.hideButtonCircleVisuals(this.placementSurface)
  }
  private hideButtonCircleVisuals(root: SceneObject): void {
    if (!root) return
    const n = root.name
    if (n !== "StoveReticleQuad" && n !== "LidReticleQuad") {
      const rmvs = root.getComponents("Component.RenderMeshVisual") as RenderMeshVisual[]
      for (let i = 0; i < rmvs.length; i++) {
        if (rmvs[i].enabled) rmvs[i].enabled = false
      }
      const imgs = root.getComponents("Component.Image") as Image[]
      for (let i = 0; i < imgs.length; i++) {
        if (imgs[i].enabled) imgs[i].enabled = false
      }
      for (let i = 0; i < root.getChildrenCount(); i++) {
        this.hideButtonCircleVisuals(root.getChild(i))
      }
    }
  }
  private initialize(): void {
    SIK.HandInputData.getDominantHand()
    this.stoveAnchor.getTransform().setWorldPosition(this.defaultStove)
    this.lidAnchor.getTransform().setWorldPosition(this.defaultLid)
    this.hidePlacementVisuals()
    this.stoveMarkerButton.onTriggerUp.add((event) => this.recordMarkerPinch(0, event.interactor.planecastPoint))
    this.lidMarkerButton.onTriggerUp.add((event) => this.recordMarkerPinch(1, event.interactor.planecastPoint))
    this.placementSurfaceButton.onTriggerUp.add((event) => this.recordMarkerPinch(this.state.placementStep, event.interactor.planecastPoint))
    this.state.subscribe((s) => this.sync(s))
    this.sync(this.state.state)
  }
  private recordMarkerPinch(markerIndex: number, point: vec3 | null): void {
    if (this.state.state !== "Placement" || this.state.placementStep !== markerIndex || this.placementLocked) return
    this.placementLocked = true
    const cam = this.cameraObject.getTransform()
    const p = point || cam.getWorldPosition().add(cam.forward.uniformScale(-108)).add(new vec3(markerIndex === 0 ? -10 : 32, -25, 0))
    if (markerIndex === 0) this.stoveAnchor.getTransform().setWorldPosition(p)
    else this.lidAnchor.getTransform().setWorldPosition(p)
    this.state.recordPlacementPinch()
    const unlock = this.createEvent("DelayedCallbackEvent")
    unlock.bind(() => { this.placementLocked = false })
    unlock.reset(1.5)
  }
  skipPlacement(): void {
    this.stoveAnchor.getTransform().setWorldPosition(this.defaultStove)
    this.lidAnchor.getTransform().setWorldPosition(this.defaultLid)
    this.state.skipPlacement()
  }
  resetPlacement(): void {
    this.placementLocked = true
    this.stoveAnchor.getTransform().setWorldPosition(this.defaultStove)
    this.lidAnchor.getTransform().setWorldPosition(this.defaultLid)
    this.state.replay()
    const unlock = this.createEvent("DelayedCallbackEvent")
    unlock.bind(() => { this.placementLocked = false })
    unlock.reset(0.8)
  }
  private sync(s: string): void {
    this.stoveMarker.getTransform().setWorldPosition(this.stoveAnchor.getTransform().getWorldPosition())
    this.lidMarker.getTransform().setWorldPosition(this.lidAnchor.getTransform().getWorldPosition())
    const show = s === "Placement"
    this.stoveMarker.enabled = show && this.state.placementStep < 1
    this.lidMarker.enabled = show && this.state.placementStep === 1
    this.placementSurface.enabled = show
    this.hidePlacementVisuals()
  }
}
