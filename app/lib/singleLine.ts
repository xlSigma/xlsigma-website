// Collapse CR, LF, and other control characters to spaces so user input cannot add header lines.
export function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();
}
