export const CANDLE_COUNT = 5;

export function createInitialCandles() {
  return Array.from({ length: CANDLE_COUNT }, () => true);
}

/**
 * Extinguishes only the specified candle index if it is currently lit.
 * Returns the same array reference if already blown out, preventing
 * repeated state transitions or celebration triggers.
 */
export function blowOutCandle(candles, index) {
  if (index < 0 || index >= candles.length || !candles[index]) {
    return candles;
  }

  return candles.map((isLit, i) => (i === index ? false : isLit));
}

export function countRemainingCandles(candles) {
  return candles.filter(Boolean).length;
}

export function areAllCandlesExtinguished(candles) {
  return candles.length === CANDLE_COUNT && candles.every((isLit) => !isLit);
}
