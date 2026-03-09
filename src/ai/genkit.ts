
import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [
    googleAI()
  ],
  model: 'googleai/gemini-2.0-flash', // Modèle de référence 2026 pour l'analyse de code profonde
});
