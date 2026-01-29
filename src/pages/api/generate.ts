import type { NextApiRequest, NextApiResponse } from 'next';
import { buildPrompt } from '@/utils/promptBuilder';

console.log('API Key present:', !!process.env.OPENAI_API_KEY);
console.log('Using model:', 'gpt-3.5-turbo');
// Fallback responses for when API fails
const getFallbackResponse = (message: string, tone: string): string => {
  const fallbacks: Record<string, string> = {
    romantic: `My heart has found its home in you. Every moment with you feels like a beautiful dream. ${message} ❤️✨`,
    funny: `I like you more than pizza. And that's saying something! ${message} 😂`,
    deep: `Some connections transcend words. What I feel for you runs deeper than any ocean. ${message}`,
    'short-sweet': `You're my favorite thought. ${message} ✨`,
    'naija-sweet': `You are a blessing in my life. Your presence makes everything better. ${message}`
  };
  
  return fallbacks[tone] || `Even the most powerful AI can't capture how much you mean to me. ${message} ❤️`;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message, tone } = req.body;

  if (!message?.trim() || !tone) {
    return res.status(400).json({ error: 'Message and tone are required' });
  }

  // Try OpenAI first, fallback if fails
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      console.log('No OpenAI API key found, using fallback');
      const fallbackNote = getFallbackResponse(message, tone);
      return res.status(200).json({ note: fallbackNote, source: 'fallback' });
    }

    console.log('Using OpenAI API for generation...');
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
    let note: string | undefined;
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo', // Cheaper and faster
          messages: [
            {
              role: 'user',
              content: buildPrompt(message, tone)
            }
          ],
          temperature: 0.7,
          max_tokens: 150,
        }),
        signal: controller.signal,
      });
    
      if (!response.ok) {
        const errorText = await response.text();
        console.warn('OpenAI API returned error:', errorText);
        throw new Error(`API error: ${response.status}`);
      }
    
      const data = await response.json();
      note = data.choices[0]?.message?.content?.trim();
    } finally {
      clearTimeout(timeoutId);
    }

    if (!note) {
      throw new Error('Empty response from AI');
    }

    console.log('Successfully generated note via OpenAI');
    res.status(200).json({ note, source: 'openai' });
    
  } catch (error) {
    console.warn('AI generation failed, using fallback:', error);
    
    // Always return a note, even if it's a fallback
    const fallbackNote = getFallbackResponse(message, tone);
    res.status(200).json({ 
      note: fallbackNote,
      source: 'fallback',
      warning: 'Using enhanced fallback response'
    });
  }
}