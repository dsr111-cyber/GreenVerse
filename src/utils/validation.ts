import { z } from 'zod';

export const UserCarbonProfileSchema = z.object({
  transportDistanceKm: z.number().min(0, "Distance cannot be negative"),
  electricityKwh: z.number().min(0, "Electricity usage cannot be negative"),
  flightHours: z.number().min(0, "Flight hours cannot be negative"),
  meatMealsPerWeek: z.number().min(0, "Meals cannot be negative").max(21, "Invalid meal count"),
});

export type UserCarbonProfile = z.infer<typeof UserCarbonProfileSchema>;

export const safeValidateProfile = (data: unknown) => {
  return UserCarbonProfileSchema.safeParse(data);
};
