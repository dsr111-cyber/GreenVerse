import { describe, it, expect } from 'vitest';
import { calculateCarbonFootprint, getPercentageBreakdown } from '../services/carbonCalculator';
import type { UserCarbonProfile } from '../utils/validation';

describe('carbonCalculator', () => {
  const mockProfile: UserCarbonProfile = {
    transportDistanceKm: 1000,
    electricityKwh: 300,
    flightHours: 2,
    meatMealsPerWeek: 5
  };

  it('calculates total footprint correctly', () => {
    const result = calculateCarbonFootprint(mockProfile);
    expect(result.transport).toBe(120); // 1000 * 0.12
    expect(result.energy).toBe(120);    // 300 * 0.4
    expect(result.flights).toBe(180);   // 2 * 90
    expect(result.food).toBe(100);      // 5 * 5 * 4
    expect(result.total).toBe(520);
  });

  it('calculates correct percentages', () => {
    const breakdown = calculateCarbonFootprint(mockProfile);
    const percentages = getPercentageBreakdown(breakdown);
    
    expect(percentages.transport).toBe(23); // 120 / 520
    expect(percentages.energy).toBe(23);
    expect(percentages.flights).toBe(35);   // 180 / 520
    expect(percentages.food).toBe(19);      // 100 / 520
  });

  it('handles zero values without NaN', () => {
    const zeroProfile = { transportDistanceKm: 0, electricityKwh: 0, flightHours: 0, meatMealsPerWeek: 0 };
    const breakdown = calculateCarbonFootprint(zeroProfile);
    const percentages = getPercentageBreakdown(breakdown);
    
    expect(percentages.transport).toBe(0);
    expect(percentages.energy).toBe(0);
  });
});
