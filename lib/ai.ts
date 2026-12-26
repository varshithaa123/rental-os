import { GoogleGenAI } from '@google/genai'

type ImageInput = {
  base64: string
  mimeType: string
}

function getClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured.')
  }
  return new GoogleGenAI({ apiKey })
}

function extractJSON(text: string): string {
  const trimmed = text
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/, '')
    .trim()

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    return trimmed
  }

  const start = trimmed.indexOf('{')
  const end = trimmed.lastIndexOf('}')
  if (start !== -1 && end > start) {
    return trimmed.slice(start, end + 1)
  }

  return '{}'
}

export async function askGeminiJSON<T>(
  prompt: string,
  image?: ImageInput
): Promise<T> {
  const ai = getClient()
  const fullPrompt = `${prompt}\n\nRespond ONLY with valid raw JSON. Do not wrap in markdown code fences.`

  let text = '{}'

  if (image) {
    const res = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        fullPrompt,
        { inlineData: { data: image.base64, mimeType: image.mimeType } },
      ],
    })
    text = res.text || '{}'
  } else {
    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: fullPrompt,
    })
    text = interaction.output_text || '{}'
  }

  return JSON.parse(extractJSON(text)) as T
}
