import { z } from "zod";

export const LessonScheme = z.object({
  id: z.string(),
  classroomId: z.string(),
  title: z.string(),
  description: z.string(),
  sourceKey: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Lesson = z.infer<typeof LessonScheme>;
