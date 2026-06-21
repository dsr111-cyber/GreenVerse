import type { CarbonBreakdown } from './carbonCalculator';
import { getPercentageBreakdown } from './carbonCalculator';

export interface Recommendation {
  id: string;
  title: string;
  reason: string;
  impactScore: 'HIGH' | 'MEDIUM' | 'LOW';
  difficultyScore: 'HARD' | 'MEDIUM' | 'EASY';
  estimatedSavings: number; // kg
}

/**
 * Analyzes the user's carbon footprint breakdown to generate actionable, personalized recommendations.
 * 
 * Logic:
 * - Transport > 30%: Triggers public transit and active commuting recommendations.
 * - Food > 20%: Triggers plant-based diet recommendations.
 * - Energy > 20%: Triggers energy efficiency recommendations (LEDs).
 * - Flights > 10%: Triggers virtual meeting recommendations.
 * - Defaults to a general "Maintain habits" recommendation if no thresholds are met.
 * 
 * @param breakdown The calculated kg CO2e footprint for each category and total.
 * @returns Array of sorted recommendations ordered by highest estimated carbon savings.
 */
export const generateRecommendations = (breakdown: CarbonBreakdown): Recommendation[] => {
  const percentages = getPercentageBreakdown(breakdown);
  const recs: Recommendation[] = [];

  if (percentages.transport > 30) {
    recs.push({
      id: 'rec_transit',
      title: 'Switch to Public Transit',
      reason: `Transportation contributes ${percentages.transport}% of your emissions. Using buses/trains for half your commute reduces this significantly.`,
      impactScore: 'HIGH',
      difficultyScore: 'MEDIUM',
      estimatedSavings: Math.round(breakdown.transport * 0.4)
    });
    recs.push({
      id: 'rec_bike',
      title: 'Active Commuting',
      reason: 'Biking or walking for short trips under 5km cuts out cold-engine emissions entirely.',
      impactScore: 'MEDIUM',
      difficultyScore: 'HARD',
      estimatedSavings: Math.round(breakdown.transport * 0.15)
    });
  }

  if (percentages.food > 20) {
    recs.push({
      id: 'rec_meat',
      title: 'Plant-Based Days',
      reason: `Food makes up ${percentages.food}% of your footprint. Swapping 2 meat meals a week for plant-based alternatives reduces agricultural emissions.`,
      impactScore: 'HIGH',
      difficultyScore: 'MEDIUM',
      estimatedSavings: 40 // ~40kg a month
    });
  }

  if (percentages.energy > 20) {
    recs.push({
      id: 'rec_led',
      title: 'LED Lighting Upgrade',
      reason: `Energy use is high (${percentages.energy}%). LEDs use 75% less energy than incandescent bulbs.`,
      impactScore: 'MEDIUM',
      difficultyScore: 'EASY',
      estimatedSavings: Math.round(breakdown.energy * 0.1)
    });
  }

  if (percentages.flights > 10) {
    recs.push({
      id: 'rec_flight',
      title: 'Virtual Meetings',
      reason: `Flights are highly carbon-intensive. Replacing one short-haul flight with a virtual meeting saves massive emissions.`,
      impactScore: 'HIGH',
      difficultyScore: 'EASY',
      estimatedSavings: Math.round(breakdown.flights * 0.8)
    });
  }

  // Fallback if none trigger
  if (recs.length === 0) {
    recs.push({
      id: 'rec_general',
      title: 'Maintain Great Habits',
      reason: 'Your emissions are incredibly low! Continue auditing your daily choices.',
      impactScore: 'LOW',
      difficultyScore: 'EASY',
      estimatedSavings: 0
    });
  }

  // Sort by highest savings first
  return recs.sort((a, b) => b.estimatedSavings - a.estimatedSavings);
};
