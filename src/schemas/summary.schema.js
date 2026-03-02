import { z } from "zod";

export const summarySchema = z.object({
  body: z.object({
    text: z
      .string({
        required_error: "O campo 'text' é obrigatório.",
        invalid_type_error: "O campo 'text' deve ser do tipo string.",
      })
      .min(50, "O campo 'text' deve ter no mínimo 50 caracteres."),

    maxSentences: z
      .number({
        invalid_type_error: "O campo 'maxSentences' deve ser do tipo número.",
      })
      .int("O campo 'maxSentences' deve ser um número inteiro.")
      .min(1, "O campo 'maxSentences' deve ser no mínimo 1.")
      .max(5, "O campo 'maxSentences' deve ser no máximo 5.")
      .optional()
      .default(3),
  }),
});
