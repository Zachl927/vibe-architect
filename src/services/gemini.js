const API_BASE = 'https://generativelanguage.googleapis.com/v1beta';
const MAX_RETRIES = 5;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const callGemini = async (apiKey, model, prompt, systemInstruction) => {
  if (!apiKey) {
    throw new Error('Gemini API key is required.');
  }

  const url = `${API_BASE}/models/${model}:generateContent?key=${apiKey}`;
  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    systemInstruction: { parts: [{ text: systemInstruction }] },
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' }
    ]
  };

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        if (attempt < MAX_RETRIES && (response.status === 429 || response.status >= 500)) {
          await delay(2 ** attempt * 1000);
          continue;
        }
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      if (!data.candidates?.length) {
        if (data.promptFeedback?.blockReason) {
          throw new Error(`Blocked by safety filters: ${data.promptFeedback.blockReason}`);
        }
        if (attempt < MAX_RETRIES) {
          await delay(2 ** attempt * 1000);
          continue;
        }
        throw new Error('API returned no response text. The model might be overloaded.');
      }

      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      if (attempt === MAX_RETRIES) {
        throw error;
      }
      await delay(2 ** attempt * 1000);
    }
  }
  return '';
};

export const cleanJSON = (text) => {
  const match = text.match(/\[.*\]/s);
  return match ? JSON.parse(match[0]) : [];
};

export const extractCode = (markdown) => {
  const match = markdown.match(/```[\w\-.]+(?::[\w\-. ]+)?\n([\s\S]*?)```/);
  return match ? match[1] : markdown;
};

