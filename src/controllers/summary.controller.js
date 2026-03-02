import { GeminiService } from "../services/gemini.service.js";

export const summarize = async (req, res, next) => {
  try {
    // Extrai o payload final validado pelo Zod (com defaults) em vez de req.body puro
    const { text, maxSentences } = req.validatedData.body;

    // Calcula os caracteres originados do input para envio nos metadados
    const characters = text.length;

    // Acessa a camada de serviço que abstrai a IA
    const summaryResult = await GeminiService.summarizeText(text, maxSentences);

    // Resposta final
    return res.status(200).json({
      summary: summaryResult,
      meta: {
        maxSentences,
        model: "gemini-2.5-flash",
        characters,
      },
    });
  } catch (error) {
    // Repassa para o errorHandler global
    next(error);
  }
};
