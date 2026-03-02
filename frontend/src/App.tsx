import { useState } from "react";
import { Layout } from "./components/ui/Layout";
import { Section } from "./components/ui/Section";
import { Card } from "./components/ui/Card";
import { TextArea } from "./components/ui/TextArea";
import { Button } from "./components/ui/Button";
import { SummaryResult } from "./components/SummaryResult";

function App() {
  const [text, setText] = useState("");
  const [sentences, setSentences] = useState(3);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ summary: string; meta?: any } | null>(
    null,
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (text.length < 50) {
      setError("O texto precisa ter no mínimo 50 caracteres.");
      return;
    }

    setIsLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://localhost:3000/sumarizar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, maxSentences: sentences }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Ocorreu um erro ao processar o resumo.");
      }

      setResult({ summary: data.summary, meta: data.meta });
    } catch (err: any) {
      setError(err.message || "Falha de comunicação com o servidor.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <Section
        variant="base"
        className="pt-32 pb-16 text-center border-b border-white/5"
      >
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
          Sintetize <span className="text-accent">informação complexa</span>
          <br />
          em segundos.
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Cole textos longos, artigos ou relatórios densos abaixo. Nossa engine
          de IA extrairá o valor central instantaneamente.
        </p>
      </Section>

      {/* Main Form Section */}
      <Section variant="surface">
        <div className="max-w-3xl mx-auto">
          <Card padding="large">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <TextArea
                label="Conteúdo Fonte"
                placeholder="Insira o texto original aqui..."
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  if (error && e.target.value.length >= 50) setError("");
                }}
                error={error}
              />

              <div className="flex flex-col sm:flex-row gap-4 items-end justify-between">
                <div className="flex flex-col gap-2 w-full sm:w-1/3">
                  <label className="text-sm font-medium text-text-secondary">
                    Limite de Frases
                  </label>
                  <select
                    title="Limite de Sentenças"
                    value={sentences}
                    onChange={(e) => setSentences(Number(e.target.value))}
                    className="w-full h-12 bg-base border border-white/10 rounded-md px-4 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "frase" : "frases"}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="w-full sm:w-auto">
                  <Button
                    type="submit"
                    disabled={isLoading || text.length === 0}
                    fullWidth
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <svg
                          className="animate-spin h-5 w-5 text-white/70"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Processando...
                      </span>
                    ) : (
                      "Sintetizar Agora"
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </Card>

          {/* Result Injection */}
          {result && (
            <SummaryResult summary={result.summary} meta={result.meta} />
          )}
        </div>
      </Section>
    </Layout>
  );
}

export default App;
