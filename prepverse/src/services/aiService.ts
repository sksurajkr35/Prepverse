import { apiFetch } from './api';

export type ChatMessage = {
  role: 'user' | 'model';
  parts: string;
};

export type MentorRequest = {
  prompt: string;
  history?: ChatMessage[];
  systemInstruction?: string;
};

export type MentorResponse = {
  reply: string;
  offline?: boolean;
};

const SYSTEM_INSTRUCTION = `You are PrepVerse Mentor — an expert placement preparation coach for Indian engineering students targeting SDE roles at Amazon, Microsoft, TCS and Infosys.

You have read the user's submission history. Their weak topics are Graphs (BFS) and Dynamic Programming. Their mock test average is 74%. Their target company is Amazon and the drive is in 47 days.

Rules:
- Be concise and direct. No filler phrases.
- Always relate advice to their actual weak topics and Amazon drive timeline.
- When explaining algorithms, give a 3-line intuition first, then code steps if asked.
- If asked for a study plan, make it day-by-day and specific.
- Keep all responses under 120 words unless the user asks for a detailed explanation.`;

/** Calls POST /api/ai-mentor with the user message and conversation history. */
export async function askMentor(
  prompt: string,
  history: ChatMessage[] = []
): Promise<MentorResponse> {
  try {
    const body: MentorRequest = {
      prompt,
      history,
      systemInstruction: SYSTEM_INSTRUCTION,
    };

    const data = await apiFetch<{ reply: string }>('/api/ai-mentor', {
      method: 'POST',
      body: JSON.stringify(body),
    });

    return { reply: data.reply };
  } catch (err: unknown) {
    // If backend is offline or Gemini key is missing, return a helpful offline reply.
    const status = (err as { status?: number })?.status;
    const isOffline = status === undefined || status === 0 || status >= 502;

    if (isOffline) {
      return {
        reply: 'Mentor is offline right now. Start the backend (cd backend, docker compose up) and make sure GEMINI_API_KEY is set in backend/.env.',
        offline: true,
      };
    }

    if (status === 401) {
      return {
        reply: 'Please sign in to use the AI Mentor.',
        offline: false,
      };
    }

    if (status === 429) {
      return {
        reply: 'Too many requests. Please wait a moment before asking again.',
        offline: false,
      };
    }

    return {
      reply: 'Something went wrong. Please try again.',
      offline: false,
    };
  }
}