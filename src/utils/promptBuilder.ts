export const buildPrompt = (userInput: string, tone: string): string => {
  const toneInstructions: Record<string, string> = {
    romantic: "Use poetic, affectionate language. Include gentle metaphors. Add 1-2 romantic emojis like ❤️✨",
    funny: "Be playful, include light jokes. Keep it upbeat and charming. Add 1-2 playful emojis like 😂🤣",
    deep: "Be emotionally reflective and sincere. Focus on connection. No emojis.",
    "short-sweet": "UNDER 50 WORDS. Direct, warm, concise. Add 1 emoji if appropriate.",
    "naija-sweet": "Use warm, respectful Nigerian-style English. Sound caring and genuine. Avoid slang completely. No emojis."
  };

  return `You are helping someone express love on Valentine's Day.

Rewrite the user's message into a beautiful love note that sounds completely human.

IMPORTANT GUIDELINES:
1. Sound NATURAL - like a real person wrote this from the heart
2. Keep it emotionally warm and sincere
3. Use simple, easy-to-understand language
4. ${tone === 'romantic' || tone === 'funny' ? 'Add 1-2 appropriate emojis' : 'No emojis'}
5. NEVER mention AI, technology, or that this was generated
6. Maintain the original sentiment but make it eloquent
7. Output ONLY the love note, nothing else

Tone: ${tone} - ${toneInstructions[tone]}

User's original message: "${userInput}"

Love Note:`;
};

export const tones = [
  { id: 'romantic', emoji: '❤️', label: 'Romantic', color: 'bg-red-50 border-red-200 text-red-700' },
  { id: 'funny', emoji: '😂', label: 'Funny', color: 'bg-yellow-50 border-yellow-200 text-yellow-700' },
  { id: 'deep', emoji: '🥹', label: 'Deep', color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { id: 'short-sweet', emoji: '✨', label: 'Short & Sweet', color: 'bg-purple-50 border-purple-200 text-purple-700' },
  { id: 'naija-sweet', emoji: '🇳🇬', label: 'Naija Sweet', color: 'bg-green-50 border-green-200 text-green-700' }
];