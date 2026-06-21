import type { SimulatorAction, EvolutionStage, Achievement } from '../types';

export const dashboardMissions = [
  { id: '1', title: 'PUBLIC TRANSIT', savings: 22, impact: 'HIGH', iconName: 'bus', color: 'bg-blue-600', textColor: 'text-primary', badgeColor: 'bg-primary/20 text-primary' },
  { id: '2', title: 'LESS MEAT', savings: 15, impact: 'MID', iconName: 'utensils', color: 'bg-orange-600', textColor: 'text-warning', badgeColor: 'bg-warning/20 text-warning' }
];

export const initialBreakdown = [
  { title: 'TRANSPORT', percent: 58, color: 'bg-primary' },
  { title: 'FOOD', percent: 26, color: 'bg-warning' },
  { title: 'ENERGY', percent: 16, color: 'bg-blue-400' }
];

export const simulatorActions: SimulatorAction[] = [
  { id: 'transit', label: 'Public Transport', impact: 'HIGH', savings: 22, active: false },
  { id: 'meat', label: 'Plant-Based Meals', impact: 'HIGH', savings: 15, active: false },
  { id: 'led', label: 'LED Lighting', impact: 'LOW', savings: 8, active: false },
  { id: 'flights', label: 'Reduce Flights', impact: 'MEDIUM', savings: 19, active: false },
];

export const evolutionStages: EvolutionStage[] = [
  { level: 1, name: 'Bare Earth', active: true },
  { level: 5, name: 'Village', active: true },
  { level: 10, name: 'Green Community', active: true },
  { level: 15, name: 'Eco City', active: false },
  { level: 20, name: 'Green Paradise', active: false },
];

export const achievements: Achievement[] = [
  { name: 'Tree Planter', color: 'bg-primary', unlocked: true },
  { name: 'Energy Saver', color: 'bg-yellow-500', unlocked: true },
  { name: 'Green Commuter', color: 'bg-blue-500', unlocked: false },
  { name: 'Plant Hero', color: 'bg-warning', unlocked: false }
];
