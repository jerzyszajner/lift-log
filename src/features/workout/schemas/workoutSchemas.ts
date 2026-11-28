import { z } from "zod";
import {
  dayExerciseSchema,
  setEntrySchema,
} from "@/features/days/schemas/daysSchemas";

export const workoutSetSchema = setEntrySchema.extend({
  done: z.boolean(),
});

export type WorkoutSet = z.infer<typeof workoutSetSchema>;

export const workoutExerciseSchema = dayExerciseSchema.extend({
  id: z.string(),
  sets: z.array(workoutSetSchema),
});

export type WorkoutExercise = z.infer<typeof workoutExerciseSchema>;

export const workoutDraftSchema = z.object({
  date: z.iso.date(),
  exercises: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      sets: z.array(
        z.object({ reps: z.number(), weight: z.number(), done: z.boolean() }),
      ),
    }),
  ),
});

export type WorkoutDraft = z.infer<typeof workoutDraftSchema>;

export const logSchema = z.object({
  date: z.iso.date(),
  dayName: z.string().min(1),
  exercises: z.array(dayExerciseSchema),
});

export type LogData = z.infer<typeof logSchema>;

export type Log = LogData & { id: string };
