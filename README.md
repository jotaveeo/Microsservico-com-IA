# Microserviço com IA (Sumarização)

Serviço REST em Node.js para resumir textos longos utilizando a inteligência artificial do Google Gemini.
Desenvolvido com Node.js puro usando ES Modules, [Express](https://expressjs.com/pt-br/) e [Zod](https://zod.dev/) para validação rigorosa dos dados, mantendo Arquitetura Limpa (Clean Code).

## 🚀 Tecnologias

- **Node.js** (Versão moderna via ES Modules)
- **Express** (Manipulação das requisições HTTP)
- **Zod** (Validação estrita de contratos)
- **@google/genai** (SDK oficial para integrar com o `gemini-2.5-flash`)

## 📦 Como Instalar

1.  **Clone este projeto** (ou descompacte a pasta).
2.  **Instale as dependências:**
    ```bash
    npm install
    ```
3.  **Configuração de Ambiente:**
    Crie um arquivo `.env` na raiz do projeto copiando o `.env.example`:
    ```bash
    cp .env.example .env
    ```
    Insira sua chave de API do Gemini no `.env`:
    ```env
    GEMINI_API_KEY=sua_chave_real
    PORT=3000
    ```
4.  **Inicie o Servidor:**
    Modo Produção:
    ```bash
    npm start
    ```
    Modo Desenvolvimento (auto-reload com node --watch):
    ```bash
    npm run dev
    ```

## 🔌 Documentação do Endpoint

### `POST /sumarizar`

Recebe um texto (mínimo de 50 caracteres) e um limite de frases e retorna um resumo gerado por IA estruturado em JSON.

**Entrada Esperada (Body - JSON):**

```json
{
  "text": "Seu texto longo que precisa ser resumido aqui... (Garanta que tenha pelo menos 50 letras).",
  "maxSentences": 3
}
```

- `text` (obrigatório): String com mínimo de 50 caracteres.
- `maxSentences` (opcional): Número inteiro entre 1 e 5. Padrão (default): 3.

**Respostas:**

- **200 OK** (Sucesso)
  ```json
  {
    "summary": "Resumo gerado pela IA restrito ao limite de frases solicitado.",
    "meta": {
      "maxSentences": 3,
      "model": "gemini-2.5-flash",
      "characters": 90
    }
  }
  ```
- **400 Bad Request** (Erro de Validação - ex: menos de 50 caracteres)
  ```json
  {
    "error": "Erro de Validação",
    "details": [
      {
        "path": "body.text",
        "message": "O campo 'text' deve ter no mínimo 50 caracteres."
      }
    ]
  }
  ```
- **500 Internal Server Error** (Falha de comunicação com a IA ou chave inválida)

### Testando com cURL:

```bash
curl -X POST http://localhost:3000/sumarizar \
-H "Content-Type: application/json" \
-d '{"text": "A Inteligência Artificial vem transformando diversos setores da sociedade. Desde a medicina até a educação, a integração de sistemas inteligentes promete otimizar processos, reduzir falhas e oferecer experiências personalizadas em larga escala.", "maxSentences": 2}'
```
