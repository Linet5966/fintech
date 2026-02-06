
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Language, Expense } from "../types";

// Helper to decode base64 for audio playback
const decodeAudioData = async (base64: string, ctx: AudioContext) => {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  const dataInt16 = new Int16Array(bytes.buffer);
  const buffer = ctx.createBuffer(1, dataInt16.length, 24000);
  const channelData = buffer.getChannelData(0);
  for (let i = 0; i < dataInt16.length; i++) {
    channelData[i] = dataInt16[i] / 32768.0;
  }
  return buffer;
};

export const playTextAsAudio = async (text: string, language: Language = 'en') => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = language === 'sw' 
    ? `Soma ujumbe huu kwa sauti ya kirafiki ya Kiswahili: ${text}`
    : `Read this message in a friendly voice: ${text}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: language === 'sw' ? 'Kore' : 'Puck' },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (base64Audio) {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const buffer = await decodeAudioData(base64Audio, ctx);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start();
  }
};

export const getKenyanFinancialAdvice = async (query: string, language: Language = 'en') => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const systemInstruction = language === 'sw' 
    ? "Wewe ni mshauri wa kifedha aliyebobea nchini Kenya. Jibu kwa Kiswahili sanifu na rahisi sana. Ikiwa mtumiaji ana shida kusoma, mpe maelekezo ya hatua kwa hatua."
    : "You are an expert financial advisor in Kenya. Provide advice in very simple English for users with low literacy. Use step-by-step instructions.";

  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: { systemInstruction, tools: [{ googleSearch: {} }] }
  });
  
  const result = await chat.sendMessage({ message: query });
  return result.text;
};

export const getLoanSimulationAnalysis = async (amount: number, duration: number, language: Language = 'en') => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Analyze a digital loan of ${amount} KES over ${duration} weeks. 
  The target user has low financial literacy.
  ${language === 'sw' ? 'Provide all analysis and warnings in simple, friendly Swahili.' : 'Provide all analysis and warnings in simple, friendly English.'}
  Include simple "Stop/Go" style advice. 
  Return JSON: { 
    "analysis": "string", 
    "warnings": ["string"], 
    "principal": number,
    "interestAndFees": number,
    "totalRepayment": number, 
    "safetyColor": "green" | "yellow" | "red" 
  }`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          analysis: { type: Type.STRING },
          warnings: { type: Type.ARRAY, items: { type: Type.STRING } },
          principal: { type: Type.NUMBER },
          interestAndFees: { type: Type.NUMBER },
          totalRepayment: { type: Type.NUMBER },
          safetyColor: { type: Type.STRING, enum: ["green", "yellow", "red"] }
        },
        required: ["analysis", "warnings", "principal", "interestAndFees", "totalRepayment", "safetyColor"]
      }
    }
  });
  return JSON.parse(response.text || '{}');
};

export const parseRawTransactions = async (text: string): Promise<Expense[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Extract expense transactions from the following text into a structured JSON list: ${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING, description: "A unique identifier string" },
            category: { type: Type.STRING, description: "Expense category e.g., Groceries, Rent, Transport" },
            amount: { type: Type.NUMBER, description: "Numerical amount of the transaction" },
            date: { type: Type.STRING, description: "Date of the transaction in ISO or simple format" }
          },
          required: ["id", "category", "amount", "date"]
        }
      }
    }
  });
  
  try {
    return JSON.parse(response.text || '[]');
  } catch (err) {
    console.error("Failed to parse transactions", err);
    return [];
  }
};
