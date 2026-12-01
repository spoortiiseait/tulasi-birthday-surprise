/**
 * Computes a bounded random (x, y) position inside a container rect
 * for the escaping NO button, ensuring it stays fully inside the container,
 * moves noticeably from its current position, and does not overlap the YES button.
 */
export function computeSafeDodgePosition({
  arenaWidth,
  arenaHeight,
  buttonWidth,
  buttonHeight,
  avoidRect = null,
  currentPos = null,
  padding = 10,
  randomFn = Math.random,
}) {
  const maxX = Math.max(padding, arenaWidth - buttonWidth - padding);
  const maxY = Math.max(padding, arenaHeight - buttonHeight - padding);

  const overlapsAvoid = (x, y) => {
    if (!avoidRect) {
      return false;
    }
    const margin = 10;
    const right = x + buttonWidth;
    const bottom = y + buttonHeight;
    return !(
      right <= avoidRect.left - margin ||
      x >= avoidRect.right + margin ||
      bottom <= avoidRect.top - margin ||
      y >= avoidRect.bottom + margin
    );
  };

  const isTooCloseToCurrent = (x, y) => {
    if (!currentPos) {
      return false;
    }
    const dx = x - currentPos.x;
    const dy = y - currentPos.y;
    return Math.hypot(dx, dy) < 42;
  };

  for (let attempt = 0; attempt < 36; attempt += 1) {
    const x = Math.round(padding + randomFn() * Math.max(0, maxX - padding));
    const y = Math.round(padding + randomFn() * Math.max(0, maxY - padding));

    if (!overlapsAvoid(x, y) && !isTooCloseToCurrent(x, y)) {
      return { x, y };
    }
  }

  // Fallback safe anchors (corners + top/bottom/side centers), preferring farthest from currentPos
  const midX = Math.round((padding + maxX) / 2);
  const midY = Math.round((padding + maxY) / 2);
  const candidates = [
    { x: padding, y: padding },
    { x: midX, y: padding },
    { x: maxX, y: padding },
    { x: padding, y: maxY },
    { x: midX, y: maxY },
    { x: maxX, y: maxY },
    { x: padding, y: midY },
    { x: maxX, y: midY },
  ];

  const nonOverlapping = candidates.filter((pt) => !overlapsAvoid(pt.x, pt.y));
  const pool = nonOverlapping.length > 0 ? nonOverlapping : candidates;

  if (currentPos) {
    const sorted = [...pool].sort(
      (a, b) =>
        Math.hypot(b.x - currentPos.x, b.y - currentPos.y) -
        Math.hypot(a.x - currentPos.x, a.y - currentPos.y)
    );
    return { x: Math.round(sorted[0].x), y: Math.round(sorted[0].y) };
  }

  return { x: Math.round(pool[0].x), y: Math.round(pool[0].y) };
}
