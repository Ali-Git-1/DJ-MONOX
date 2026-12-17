import { CanvasTexture, SRGBColorSpace } from "three";

export function createWoodTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;

  const ctx = canvas.getContext("2d")!;

  const gradient = ctx.createLinearGradient(0, 0, 1024, 512);
  gradient.addColorStop(0, "#8f2928");
  gradient.addColorStop(0.5, "#68201f");
  gradient.addColorStop(1, "#9d3831");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 512);

  for (let i = 0; i < 180; i++) {
    const y = Math.random() * 512;
    const wave = Math.random() * 12 + 2;

    ctx.beginPath();
    ctx.moveTo(0, y);

    ctx.bezierCurveTo(
      300,
      y + wave,
      700,
      y - wave,
      1024,
      y + Math.random() * 5,
    );

    ctx.strokeStyle =
      i % 3 === 0 ? "rgba(35, 8, 8, 0.22)" : "rgba(235, 135, 105, 0.12)";

    ctx.lineWidth = Math.random() * 2 + 0.4;
    ctx.stroke();
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;

  return texture;
}
