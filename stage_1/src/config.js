import { z } from "zod";

const EnvSchema = z.object({
  PORT: z.coerce.number(),
  APP_NAME: z.string().min(1),
});

const result = EnvSchema.safeParse(process.env);

if (!result.success) {
  console.error("Invalid environment variables");
  console.error(result.error.format());
  process.exit(1);
}

export const config = result.data;
