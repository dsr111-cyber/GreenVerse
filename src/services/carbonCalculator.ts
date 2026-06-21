import type { UserCarbonProfile } from '../utils/validation';

export interface CarbonBreakdown {
  transport: number;
  energy: number;
  food: number;
  flights: number;
  total: number;
}

/**
 * Converts a raw UserCarbonProfile (user inputs) into a CarbonBreakdown (kg CO2e per month).
 * 
 * Logic (Rough Estimations):
 * - Transport: 0.12 kg CO2e per km driven.
 * - Energy: 0.4 kg CO2e per kWh from the grid.
 * - Flights: 90 kg CO2e per hour of flight.
 * - Food: 5 kg CO2e per meat-heavy meal (calculated monthly).
 * 
 * @param profile Validated user inputs containing distances, usages, and meal frequencies.
 * @returns An object containing the calculated carbon emissions per category and the total.
 */
export const calculateCarbonFootprint = (profile: UserCarbonProfile): CarbonBreakdown => {
  // Rough estimations in kg CO2e per month
  const transport = profile.transportDistanceKm * 0.12; // 0.12 kg/km average car
  const energy = profile.electricityKwh * 0.4; // 0.4 kg/kWh average grid
  const flights = profile.flightHours * 90; // 90 kg/hour flight
  const food = profile.meatMealsPerWeek * 5 * 4; // roughly 5kg per meat meal, 4 weeks

  return {
    transport: Math.round(transport),
    energy: Math.round(energy),
    food: Math.round(food),
    flights: Math.round(flights),
    total: Math.round(transport + energy + food + flights)
  };
};

export const getPercentageBreakdown = (breakdown: CarbonBreakdown) => {
  if (breakdown.total === 0) return { transport: 0, energy: 0, food: 0, flights: 0 };
  
  return {
    transport: Math.round((breakdown.transport / breakdown.total) * 100),
    energy: Math.round((breakdown.energy / breakdown.total) * 100),
    food: Math.round((breakdown.food / breakdown.total) * 100),
    flights: Math.round((breakdown.flights / breakdown.total) * 100),
  };
};
