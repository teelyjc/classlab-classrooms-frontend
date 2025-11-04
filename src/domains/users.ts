import { z } from "zod";

export const role = z.enum(["Normal", "Pro"]);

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
  role: role,
});

export const Participant = z.object({
  id: z.string(),
  firstname: z.string(),
  lastname: z.string(),
  joinedAt: z.date(),
  role: z.string(),
});

export const signUpUser = User.pick({
  email: true,
  username: true,
  password: true,
  firstname: true,
  lastname: true,
})
  .extend({
    confirmPassword: z.string(),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
      ctx.addIssue({
        code: "custom",
        message: "รหัสผ่านไม่ตรงกัน",
        path: ["confirmPassword"],
      });
    }
  });

export const updateUser = User.pick({
  password: true,
  firstname: true,
  lastname: true,
});

export type User = z.infer<typeof User>;
export type Participant = z.infer<typeof Participant>;
export const UserRole = role.Enum;
export type SignUpUser = z.infer<typeof signUpUser>;
export type UpdateUser = z.infer<typeof updateUser>;
