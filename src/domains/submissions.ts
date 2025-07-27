import { z } from "zod";

export const SubmissionScheme = z.object({
  id: z.string(),
  userId: z.string(),
  assignmentId: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Submission = z.infer<typeof SubmissionScheme>;
