import { z } from "zod";

export const contactIntentSchema = z.enum(["demo", "general"]);

export const contactRequestSchema = z.object({
  intent: contactIntentSchema,
  name: z.string().trim().min(2, "Enter your name.").max(120),
  workEmail: z.string().trim().email("Enter a valid work email.").max(254),
  organization: z.string().trim().min(2, "Enter your organization.").max(160),
  industry: z.string().trim().min(2, "Select or enter an industry.").max(100),
  organizationSize: z.enum(["1-49", "50-249", "250-999", "1000+", "not-sure"]),
  useCase: z
    .string()
    .trim()
    .min(20, "Tell us a little more about the signing workflow.")
    .max(2000),
  consent: z.literal(true, {
    error: "Confirm that we may use these details to respond to your enquiry.",
  }),
  website: z.string().max(0).optional().default(""),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;
