'use server';

/**
 * @fileOverview A flow to evaluate recycling uploads and award Green Points.
 *
 * - evaluateRecyclingUpload - A function that handles the evaluation process.
 * - EvaluateRecyclingUploadInput - The input type for the evaluateRecyclingUpload function.
 * - EvaluateRecyclingUploadOutput - The return type for the evaluateRecyclingUpload function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const EvaluateRecyclingUploadInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the recycled waste, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type EvaluateRecyclingUploadInput = z.infer<typeof EvaluateRecyclingUploadInputSchema>;

const EvaluateRecyclingUploadOutputSchema = z.object({
  greenPoints: z
    .number()
    .describe('The number of Green Points awarded for the recycling upload.'),
  wasteType: z.string().describe('The type of waste in the uploaded photo.'),
  quantityEstimate: z
    .string()
    .describe('An estimate of the quantity of waste in the uploaded photo.'),
});
export type EvaluateRecyclingUploadOutput = z.infer<typeof EvaluateRecyclingUploadOutputSchema>;

export async function evaluateRecyclingUpload(
  input: EvaluateRecyclingUploadInput
): Promise<EvaluateRecyclingUploadOutput | null> {
  return evaluateRecyclingUploadFlow(input);
}

const prompt = ai.definePrompt({
  name: 'evaluateRecyclingUploadPrompt',
  input: {schema: EvaluateRecyclingUploadInputSchema},
  output: {schema: EvaluateRecyclingUploadOutputSchema},
  model: googleAI.model('gemini-2.5-pro'),
  prompt: `You are an AI assistant that evaluates photos of recycled waste and awards Green Points based on the type and quantity of waste.

  Analyze the following photo and determine the type of waste, estimate the quantity, and award an appropriate number of Green Points. If the image does not contain identifiable waste, your response should indicate zero points and "Unidentifiable".

  Photo: {{media url=photoDataUri}}

  Consider the following when awarding Green Points:
  - Paper: 1 point per kg
  - Plastic: 2 points per kg
  - Metal: 3 points per kg
  - E-waste: 5 points per kg`,
});

const evaluateRecyclingUploadFlow = ai.defineFlow(
  {
    name: 'evaluateRecyclingUploadFlow',
    inputSchema: EvaluateRecyclingUploadInputSchema,
    outputSchema: z.union([EvaluateRecyclingUploadOutputSchema, z.null()]),
  },
  async input => {
    try {
      const {output} = await prompt(input);
      // The output is automatically validated against the output schema by Genkit.
      // If it's invalid, Genkit throws an error which will be caught below.
      return output;
    } catch (error) {
      console.error('Error in evaluateRecyclingUploadFlow:', error);
       // Return null on any error to ensure the server action can handle it gracefully.
      return null;
    }
  }
);
