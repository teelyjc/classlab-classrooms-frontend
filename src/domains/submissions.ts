import { z } from "zod";

export const SubmissionScheme = z.object({
  id: z.string(),
  userId: z.string(),
  classroomId: z.string(),
  assignmentId: z.string(),
  path: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const SubmissionInfoScheme = z.object({
  submissionId: z.string(),
  assignmentId: z.string(),
  ownerFullname: z.string(),
  classroomId: z.string(),
  createdAt: z.date(),
});

export type Submission = z.infer<typeof SubmissionScheme>;
export type SubmissionInfo = z.infer<typeof SubmissionInfoScheme>;
