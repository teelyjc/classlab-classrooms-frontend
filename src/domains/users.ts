import { z } from "zod";

export const User = z.object({
  id: z.string(),
  email: z.string(),
  username: z.string(),
  password: z.string(),
  firstname: z.string(),
  lastname: z.string(),
  profilePictureUrl: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createUser = User.pick({
  email: true,
  password: true,
  firstname: true,
  lastname: true,
}).extend({
  confirmPassword: z.string(),
});

export const updateUser = User.pick({
  password: true,
  firstname: true,
  lastname: true,
});

export type User = z.infer<typeof User>;
export type CreateUser = z.infer<typeof createUser>;
export type UpdateUser = z.infer<typeof updateUser>;
