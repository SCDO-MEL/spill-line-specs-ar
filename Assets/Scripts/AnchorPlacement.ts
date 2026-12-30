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
  onAwake(): void {
    this.createEvent("OnStartEvent").bind(() => {
      // UIKit Button signals are created during the button component's startup.
      // Controllers can receive OnStart before sibling UI components finish waking.
      const wait = this.createEvent("DelayedCallbackEvent")
      wait.bind(() => this.initialize())
      wait.reset(0.25)
    })
  }
  private initialize(): void {
    // Ensure SIK's hand provider is initialized; UIKit Button events below are
    // Interactor pinch-start/end events and also accept Interactive Preview mouse input.
    SIK.HandInputData.getDominantHand()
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
    const p = point || cam.getWorldPosition().add(cam.forward.uniformScale(-100)).add(new vec3(0, -18, 0))
    if (markerIndex === 0) this.stoveAnchor.getTransform().setWorldPosition(p)
    else this.lidAnchor.getTransform().setWorldPosition(p)
    this.state.recordPlacementPinch()
    const unlock = this.createEvent("DelayedCallbackEvent")
    unlock.bind(() => { this.placementLocked = false })
    unlock.reset(1.5)
  }
  skipPlacement(): void {
    this.stoveAnchor.getTransform().setWorldPosition(new vec3(0, -18, -110))
    this.lidAnchor.getTransform().setWorldPosition(new vec3(62, -18, -100))
    this.state.skipPlacement()
  }
  resetPlacement(): void {
    this.placementLocked = true
    this.stoveAnchor.getTransform().setWorldPosition(new vec3(0, -18, -110))
    this.lidAnchor.getTransform().setWorldPosition(new vec3(62, -18, -100))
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
  }
}
