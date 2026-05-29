import 'server-only';
import { GenerateIdeaResponse } from '@/types';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export async function generateStartupIdeas(prompt: string): Promise<GenerateIdeaResponse> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not defined');
  }

  const systemPrompt = `
    You are a startup ideation expert. 
    Generate 3 unique, high-potential startup ideas based on the user's input.
    Return ONLY a JSON object in the following format:
    {
      "ideas": [
        {
          "idea_name": "Name of the startup",
          "problem": "What problem does it solve?",
          "solution": "How does it solve it?",
          "target_user": "Who is the primary customer?",
          "monetization": "How will it make money?",
          "market_gap": "Why doesn't this exist or why is current solution bad?"
        }
      ]
    }
    Ensure the JSON is valid and follows the structure exactly.
  `;

  const response = await fetch(OPENROUTER_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://ideation-saas.com', // Optional
      'X-Title': 'Ideation SaaS', // Optional
    },
    body: JSON.stringify({
      model: 'meta-llama/llama-3.1-8b-instruct:free', // Using a free/cheap model for MVP
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Input: ${prompt}` }
      ],
      response_format: { type: 'json_object' }
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to call OpenRouter API');
  }

  const data = await response.json();
  const content = data.choices[0].message.content;
  
  try {
    return JSON.parse(content) as GenerateIdeaResponse;
  } catch (e) {
    console.error('Failed to parse AI response:', content);
    throw new Error('Invalid AI response format');
  }
}
