import { z } from "zod";

import { ListOptionsScheme } from "@/domains/shared";

const Status = z.enum(["Created", "Expired"]);

export const AssignmentScheme = z.object({
  id: z.string(),
  classroomId: z.string(),
  title: z.string(),
  description: z.string(),
  status: Status,
  createdAt: z.date(),
  updatedAt: z.date(),
  expiredAt: z.date().optional(),
});

export const CreateAssignmentScheme = AssignmentScheme.pick({
  title: true,
  description: true,
  status: true,
  expiredAt: true,
});

export const EditAssignmentScheme = AssignmentScheme.pick({
  title: true,
  description: true,
  status: true,
  expiredAt: true,
});

export type Assignment = z.infer<typeof AssignmentScheme>;
export type CreateAssignment = z.infer<typeof CreateAssignmentScheme>;
export type EditAssignment = z.infer<typeof EditAssignmentScheme>;

export const AssignmentStatus = Status.Enum;

export const GetAssignmentParams = AssignmentScheme.pick({
  id: true,
  classroomId: true,
});

export const GetAssignmentsParams = AssignmentScheme.pick({
  classroomId: true,
}).extend({
  listOptions: ListOptionsScheme.optional(),
});

export type GetAssignmentParams = z.infer<typeof GetAssignmentParams>;
export type GetAssignmentsParams = z.infer<typeof GetAssignmentsParams>;
export type CreateAssignmentParams = z.infer<typeof CreateAssignmentScheme>;
export type EditAssignmentParams = z.infer<typeof EditAssignmentScheme>;

export const StatusString = (s: z.infer<typeof Status>): string => {
  switch (s) {
    case "Created":
      return "มอบหมายแล้ว";
    case "Expired":
      return "เกินกำหนด";
    default: {
      throw new Error("Status for assignment is invalid");
    }
  }
};
