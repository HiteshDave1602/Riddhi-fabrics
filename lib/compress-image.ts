/**
 * Shrinks a photo in the browser so it fits the upload limit (Vercel free functions
 * accept ~4.5 MB per request). Phone photos of 3–10 MB typically end up at 0.3–1 MB.
 * Returns the original file if it's already small, or if compression isn't possible.
 */
export async function compressImage(file: File, maxBytes: number, maxSide = 2200): Promise<File> {
  if (!/^image\/(jpeg|png)$/.test(file.type)) return file;
  if (file.size <= maxBytes * 0.6) return file;

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    return file;
  }

  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return file;
  ctx.fillStyle = "#ffffff"; // flatten PNG transparency (drawings) onto white
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  for (const quality of [0.85, 0.75, 0.62, 0.5]) {
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", quality));
    if (blob && blob.size <= maxBytes) {
      const name = file.name.replace(/\.(png|jpe?g)$/i, "") + ".jpg";
      return new File([blob], name, { type: "image/jpeg" });
    }
  }
  return file;
}
