@component
export class V1TextureBinder extends BaseScriptComponent {
  @input tex: Texture
  @input additive: boolean = false

  onAwake(): void {
    const img = this.sceneObject.getComponent("Component.Image") as Image
    if (!img || !this.tex) return
    if (img.mainMaterial) {
      const mat = img.mainMaterial.clone()
      mat.mainPass.baseTex = this.tex
      mat.mainPass.baseColor = new vec4(1, 1, 1, 1)
      mat.mainPass.blendMode = this.additive ? BlendMode.Add : BlendMode.Normal
      mat.mainPass.depthWrite = false
      mat.mainPass.twoSided = true
      img.mainMaterial = mat
    }
  }
}
