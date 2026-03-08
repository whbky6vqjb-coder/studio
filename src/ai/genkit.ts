import { genkit } from 'genkit';
import { amazonBedrock } from '@genkit-ai/amazon-bedrock';

export const ai = genkit({
  plugins: [
    amazonBedrock({
      region: process.env.AWS_REGION || 'us-east-1',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
      },
    }),
  ],
  model: 'amazon-bedrock/anthropic.claude-v4.6-opus',
});
