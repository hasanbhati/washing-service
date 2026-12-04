import * as z from "zod";

export function warsawToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Warsaw" }).format(new Date());
}

const phone = z
  .string()
  .trim()
  .regex(/^[+\d][\d\s-]{7,16}$/, { error: "Podaj numer telefonu, np. 000 000 000." });

export const CheckoutSchema = z
  .object({
    customerName: z.string().trim().min(2, { error: "Podaj imię i nazwisko." }).max(120),
    email: z.email({ error: "Podaj poprawny adres e-mail." }).trim().max(160),
    phone,
    address: z.string().trim().min(5, { error: "Podaj adres odbioru lub realizacji." }).max(240),
    preferredDate: z
      .string()
      .trim()
      .regex(/^\d{4}-\d{2}-\d{2}$/, { error: "Wybierz datę." })
      .refine((v) => v >= warsawToday(), { error: "Wybierz dzisiejszą lub przyszłą datę." })
      .optional()
      .or(z.literal("")),
    notes: z.string().trim().max(1000).optional().default(""),
    wantsInvoice: z.boolean().default(false),
    nip: z.string().trim().max(20).optional().default(""),
    consent: z.literal(true, { error: "Zaakceptuj regulamin i politykę prywatności." }),
    cart: z
      .array(z.object({ serviceId: z.number().int().positive(), quantity: z.number().int() }))
      .min(1, { error: "Koszyk jest pusty." })
      .max(30),
  })
  .refine((d) => !d.wantsInvoice || /^\d{10}$/.test(d.nip.replace(/[\s-]/g, "")), {
    error: "Podaj 10-cyfrowy NIP do faktury.",
    path: ["nip"],
  });

export const QuoteSchema = z.object({
  serviceId: z.coerce.number().int().positive().optional(),
  name: z.string().trim().min(2, { error: "Podaj imię." }).max(120),
  phone,
  email: z.email({ error: "Podaj poprawny adres e-mail." }).trim().max(160).optional().or(z.literal("")),
  address: z.string().trim().max(240).optional().default(""),
  message: z.string().trim().min(10, { error: "Opisz krótko, co trzeba zrobić (min. 10 znaków)." }).max(2000),
  consent: z.literal("on", { error: "Zaakceptuj politykę prywatności." }),
  website: z.string().max(0).optional(), // honeypot: real people leave it empty
});

export type FieldErrors = Record<string, string[] | undefined>;
export type FormResult = { ok?: boolean; message?: string; errors?: FieldErrors; values?: Record<string, string> } | undefined;

export function fieldErrors(error: z.ZodError): FieldErrors {
  return z.flattenError(error).fieldErrors as FieldErrors;
}
