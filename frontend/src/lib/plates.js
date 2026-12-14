// A pin-loaded cable stack: 20 plates, 10 lb apart. Level 1 is the carriage
// with no plate stacked; level 9 is the one the yellow pin sits on.
const KG = [4.5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54, 59, 64, 68, 73, 77, 82, 86, 91]

export const PLATE_STACK = KG.map((kg, i) => ({ level: i + 1, lb: (i + 1) * 10, kg, pin: i + 1 === 9 }))

export function plateLevel(level) {
  return Number.isInteger(level) && level >= 1 && level <= PLATE_STACK.length ? PLATE_STACK[level - 1] : null
}

export function plateWeight(level, unit) {
  const row = plateLevel(level)
  return row ? (unit === 'lb' ? row.lb : row.kg) : null
}

// Ascending scan with a strict improvement keeps ties on the lower level.
export function nearestPlateLevel(weight, unit) {
  if (!isFinite(weight) || weight <= 0) return 1
  let best = PLATE_STACK[0]
  for (const row of PLATE_STACK) {
    if (Math.abs((unit === 'lb' ? row.lb : row.kg) - weight) < Math.abs((unit === 'lb' ? best.lb : best.kg) - weight)) best = row
  }
  return best.level
}
