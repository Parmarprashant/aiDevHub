const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const GEMINI_MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
  error?: {
    message?: string;
  };
}

export class AIService {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private buildPrompt(prompt: string, systemPrompt?: string): string {
    return systemPrompt ? `${systemPrompt}\n\n${prompt}` : prompt;
  }

  private async parseResponse(response: Response): Promise<GeminiResponse> {
    const data = (await response.json()) as GeminiResponse;

    if (!response.ok) {
      throw new Error(data.error?.message || 'API request failed');
    }

    return data;
  }

  private extractText(data: GeminiResponse): string {
    return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
  }

  private isUnsupportedModel(message: string): boolean {
    return /not found|not supported|unsupported/i.test(message);
  }

  private async requestContent(prompt: string, systemPrompt?: string): Promise<string> {
    const fullPrompt = this.buildPrompt(prompt, systemPrompt);
    let lastError: Error | null = null;

    for (const model of GEMINI_MODELS) {
      try {
        const response = await fetch(`${GEMINI_API_BASE}/${model}:generateContent?key=${this.apiKey}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: fullPrompt,
                  },
                ],
              },
            ],
          }),
        });

        const data = await this.parseResponse(response);
        const text = this.extractText(data);

        if (!text) {
          throw new Error('The AI response was empty. Please try rephrasing your request.');
        }

        return text;
      } catch (error) {
        const message = error instanceof Error ? error.message : 'API request failed';

        if (this.isUnsupportedModel(message)) {
          lastError = new Error(message);
          continue;
        }

        throw new Error(message);
      }
    }

    throw new Error(
      lastError?.message ||
        'No supported Gemini model is available for this API key right now. Please verify the key and try again.'
    );
  }

  async generateContent(prompt: string, systemPrompt?: string): Promise<string> {
    try {
      return await this.requestContent(prompt, systemPrompt);
    } catch (error) {
      console.error('AI Service Error:', error);
      throw error;
    }
  }

  async *streamContent(prompt: string, systemPrompt?: string): AsyncGenerator<string, void, unknown> {
    try {
      const text = await this.requestContent(prompt, systemPrompt);

      for (const char of text) {
        yield char;
        await new Promise((resolve) => setTimeout(resolve, 20));
      }
    } catch (error) {
      console.error('Stream Error:', error);
      throw error;
    }
  }
}

export const getAIService = (apiKey: string) => new AIService(apiKey);
