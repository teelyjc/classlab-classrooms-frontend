import { z } from "zod";

export const BaseClassroomScheme = z.object({
  id: z.string(),
  ownerId: z.string(),
  title: z.string(),
  description: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const InvitationScheme = z.object({
  id: z.string(),
  classroomId: z.string(),
  code: z.string(),
  expiredAt: z.date(),
});

export const ClassroomScheme = BaseClassroomScheme.extend({
  participantCount: z.number(),
  assignmentCount: z.number(),
});

export const CreateClassroomScheme = BaseClassroomScheme.pick({
  title: true,
  description: true,
});

export const JoinClassroomScheme = z.object({
  code: z.string(),
});

export type BaseClassroom = z.infer<typeof BaseClassroomScheme>;
export type Classroom = z.infer<typeof ClassroomScheme>;
export type Invitation = z.infer<typeof InvitationScheme>;
export type CreateClassroom = z.infer<typeof CreateClassroomScheme>;
export type JoinClassroom = z.infer<typeof JoinClassroomScheme>;
