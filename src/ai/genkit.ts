import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [
    googleAI({
      // Supporting both standard and user-defined environment variable names
      apiKey: process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GOOGLE_GENAI_API_KEY,
    }),
  ],
  // Updated to specifically target gemini-1.5-flash as requested
  model: 'googleai/gemini-1.5-flash',
});
