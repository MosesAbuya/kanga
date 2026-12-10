export function getSectionLineProgress(
  sectionTop: number,
  sectionHeight: number,
  headY: number,
  reducedMotion = false,
): number {
  if (reducedMotion) return 1;
  if (
    !Number.isFinite(sectionTop) ||
    !Number.isFinite(sectionHeight) ||
    !Number.isFinite(headY) ||
    sectionHeight <= 0
  ) {
    return 0;
  }

  return Math.max(0, Math.min(1, (headY - sectionTop) / sectionHeight));
}
