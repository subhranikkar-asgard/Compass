
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

export class CompassService {
  private ai: GoogleGenAI;
  private chat: Chat | null = null;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  private initChat() {
    if (!this.chat) {
      this.chat = this.ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_PROMPT,
          temperature: 0.7,
          topP: 0.9,
          maxOutputTokens: 1000,
        },
      });
    }
  }

  async sendMessageStream(message: string, onChunk: (text: string) => void) {
    this.initChat();
    if (!this.chat) return;

    try {
      const responseStream = await this.chat.sendMessageStream({ message });
      for await (const chunk of responseStream) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          onChunk(c.text);
        }
      }
    } catch (error) {
      console.error("Compass Gemini Error:", error);
      onChunk("I'm sorry, I'm having a little trouble connecting right now. But I'm still here with you. Let's take a deep breath together.");
    }
  }

  reset() {
    this.chat = null;
  }
}

export const compassService = new CompassService();
