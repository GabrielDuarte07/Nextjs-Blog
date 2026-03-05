import type { ZodError } from "zod";

export function getZodErrorMessage(error: ZodError) {
  return error.issues.map((issue) => issue.message);
}
