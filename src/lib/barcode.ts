export interface Bar {
  x: number
  width: number
}

/**
 * Builds a deterministic, decorative barcode from a string. It doesn't
 * encode to a real symbology; it just gives every input a stable look.
 */
export function createBarcode(input: string, totalWidth = 200): Bar[] {
  const widths: number[] = []
  for (const char of input.toUpperCase()) {
    const code = char.charCodeAt(0)
    widths.push((code % 3) + 1, ((code >> 2) % 2) + 1, ((code >> 3) % 3) + 1, (code % 2) + 1)
  }

  const unit = totalWidth / widths.reduce((sum, w) => sum + w, 0)
  const bars: Bar[] = []
  let x = 0
  widths.forEach((w, i) => {
    // Alternate bar / space, starting with a bar.
    if (i % 2 === 0) bars.push({ x, width: w * unit })
    x += w * unit
  })
  return bars
}
