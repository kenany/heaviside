/**
 * The Heaviside step function.
 *
 * @param n The number to evaluate.
 * @returns `1` if `n` is greater than or equal to `0`, otherwise `0`.
 *
 * @example
 * ```ts
 * heaviside(42);
 * // => 1
 *
 * heaviside(-1);
 * // => 0
 *
 * heaviside(0);
 * // => 1
 * ```
 */
export function heaviside(n: number): number {
  return +(n >= 0);
}
