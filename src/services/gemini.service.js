import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  /**
   * Envia o texto para a API do Gemini e restringe a resposta.
   * @param {string} text - Texto a ser resumido
   * @param {number} maxSentences - Máximo de frases desejadas
   * @returns {Promise<string>} O resumo gerado
   */
  static async summarizeText(text, maxSentences) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error(
        "A variável de ambiente GEMINI_API_KEY não foi configurada.",
      );
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const payload = `Resuma o texto abaixo em no máximo ${maxSentences} frases.

Regras:
- Não invente fatos.
- Não adicione introduções.
- Retorne apenas o resumo em texto plano.

Texto: ${text}`;

    try {
      console.log("Chamando Gemini API com gemini-2.5-flash...");
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: payload,
      });

      console.log("Resposta Gemini recebida.");
      return response.text.trim();
    } catch (error) {
      console.error("Erro na chamada da API Gemini:");
      console.error(error); // Logs the complete Error Object.
      throw new Error(
        "Falha ao se comunicar com a inteligência artificial para gerar o resumo.",
      );
    }
  }
}
