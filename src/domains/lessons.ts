import { z } from "zod";

export const LessonScheme = z.object({
  id: z.string(),
  assignmentId: z.string(),
  sourceUrl: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Lesson = z.infer<typeof LessonScheme>;
