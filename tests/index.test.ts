import { heaviside } from 'heaviside';
import { describe, expect, it } from 'vitest';

describe('heaviside', () => {
  it('should be a function', () => {
    expect(heaviside).toBeTypeOf('function');
  });

  it('should return 1 for positive numbers', () => {
    expect(heaviside(1)).toBe(1);
    expect(heaviside(2)).toBe(1);
  });

  it('should return 0 for negative numbers', () => {
    expect(heaviside(-1)).toBe(0);
    expect(heaviside(-2)).toBe(0);
  });

  it('should return 1 for 0', () => {
    expect(heaviside(0)).toBe(1);
  });
});
