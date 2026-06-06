import 'server-only';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export interface GeneratedMeta {
  metaTitle: string;
  metaDescription: string;
}

export async function generateMetaTags(
  title: string,
  content: string,
  focusKeyword: string
): Promise<GeneratedMeta> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not defined in env variables');
  }

  const systemPrompt = `
    You are an expert SEO metadata copywriter.
    Your task is to generate an optimized Meta Title and Meta Description for a blog post.
    
    CRITICAL Requirements:
    1. Meta Title: Must be between 50 and 60 characters long.
    2. Meta Description: Must be between 120 and 160 characters long.
    3. If a Focus Keyword is provided, it MUST appear in both the Meta Title and Meta Description.
    4. Output MUST be a valid JSON object in EXACTLY this format:
    {
      "metaTitle": "Your optimized title here",
      "metaDescription": "Your optimized meta description here"
    }
    No surrounding text, markup, or markdown blocks. Just the JSON object.
  `;

  const userPrompt = `
    Post Title: ${title}
    Focus Keyword: ${focusKeyword || 'None'}
    Content Snippet: ${content.substring(0, 1500)}
  `;

  const response = await fetch(OPENROUTER_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://ideation-saas.com',
      'X-Title': 'Ideation SaaS SEO Module',
    },
    body: JSON.stringify({
      model: 'meta-llama/llama-3.1-8b-instruct:free',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      response_format: { type: 'json_object' }
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'OpenRouter API failed');
  }

  const data = await response.json();
  const rawContent = data.choices[0].message.content;

  try {
    return JSON.parse(rawContent) as GeneratedMeta;
  } catch (e) {
    console.error('Failed to parse meta tags response:', rawContent);
    throw new Error('Invalid JSON format returned from SEO LLM');
  }
}

export async function generateSchemaGraph(
  title: string,
  content: string,
  focusKeyword: string,
  slug: string
): Promise<any> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not defined in env variables');
  }

  const systemPrompt = `
    You are an expert search engine engineer specializing in schema markup and structured data graphs.
    Generate a complete, valid JSON-LD schema graph representing this blog post.
    
    Structure it inside a standard schema root object:
    {
      "@context": "https://schema.org",
      "@graph": [
        ...
      ]
    }
    
    Include:
    1. A "BlogPosting" object representing the article (with headline, datePublished, description, author, etc.).
    2. A "WebPage" object (linking to the page URL).
    3. An "Organization" object (as publisher).
    
    Ensure all node references are connected correctly via "@id" targets.
    Provide ONLY valid, parseable JSON. Do not wrap in markdown \`\`\`json blocks.
  `;

  const userPrompt = `
    Post Title: ${title}
    URL Slug: ${slug}
    Focus Keyword: ${focusKeyword || 'None'}
    Content Snippet: ${content.substring(0, 1000)}
  `;

  const response = await fetch(OPENROUTER_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://ideation-saas.com',
      'X-Title': 'Ideation SaaS SEO Module',
    },
    body: JSON.stringify({
      model: 'meta-llama/llama-3.1-8b-instruct:free',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      response_format: { type: 'json_object' }
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'OpenRouter API failed');
  }

  const data = await response.json();
  const rawContent = data.choices[0].message.content;

  try {
    return JSON.parse(rawContent);
  } catch (e) {
    console.error('Failed to parse schema response:', rawContent);
    throw new Error('Invalid JSON-LD schema format returned from SEO LLM');
  }
}
