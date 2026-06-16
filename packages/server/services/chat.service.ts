import fs from 'fs';
import path from 'path';

const parkInfo = fs.readFileSync(
  path.join(__dirname, '..', 'llm', 'prompts', 'WonderWorld.md'),
  'utf-8',
);

type ChatResponse = {
  id: string;
  message: string;
};

// Public interface
export const chatService = {
  async sendMessage(
    prompt: string,
    conversationId: string,
  ): Promise<ChatResponse> {
    // logic to send message to openai

    return {
      id: '123',
      message: 'Hello, how are you?',
    };
  },
};
