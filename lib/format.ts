/** Two-digit running number for a zero-based list index: 0 → "01". */
export const formatIndex = (index: number) => String(index + 1).padStart(2, '0');

/** Two-digit form of a count: 4 → "04". */
export const formatCount = (count: number) => String(count).padStart(2, '0');
