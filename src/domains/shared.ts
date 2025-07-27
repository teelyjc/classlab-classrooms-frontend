import { z } from "zod";

export const ListOptionsScheme = z.object({
  page: z.string(),
  limit: z.string(),
});

export type ListOptions = z.infer<typeof ListOptionsScheme>;
