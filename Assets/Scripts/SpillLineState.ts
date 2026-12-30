export type SpillLineMode = "Placement" | "Ready" | "Step1Lid" | "Step2Heat" | "Safe"

@component
export class SpillLineState extends BaseScriptComponent {
  @input state: string = "Placement"
  @input placementStep: number = 0
  private listeners: Array<(state: SpillLineMode) => void> = []

  subscribe(fn: (state: SpillLineMode) => void): () => void {
    this.listeners.push(fn)
    return () => { this.listeners = this.listeners.filter((f) => f !== fn) }
  }
  notify(): void { for (let i = 0; i < this.listeners.length; i++) this.listeners[i](this.state as SpillLineMode) }
  private set(next: SpillLineMode): void { this.state = next; this.notify() }
  recordPlacementPinch(): void {
    if (this.state !== "Placement") return
    this.placementStep = Math.min(2, this.placementStep + 1)
    if (this.placementStep >= 2) this.set("Ready")
    else this.notify()
  }
  skipPlacement(): void { this.placementStep = 2; this.set("Ready") }
  triggerFlareUp(): void { if (this.state === "Ready") this.set("Step1Lid") }
  completeCurrentStep(): void {
    if (this.state === "Step1Lid") this.set("Step2Heat")
    else if (this.state === "Step2Heat") this.set("Safe")
  }
  replay(): void { this.placementStep = 0; this.set("Placement") }
}
