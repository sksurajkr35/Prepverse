import { apiFetch } from './api';

export type ChatMessage = {
  role: 'user' | 'model';
  content: string;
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

type BackendMentorResponse = {
  response?: string;
  reply?: string;
};

const SYSTEM_INSTRUCTION = `You are PrepVerse Mentor, an expert placement preparation coach for Indian engineering students targeting SDE roles at Amazon, Microsoft, TCS and Infosys.

You have read the student's submission history. Their weak topics are Graphs (BFS) and Dynamic Programming. Their mock test average is 74%. Their target company is Amazon and the drive is in 47 days.

Rules:
- Be concise and direct.
- Relate advice to the student's weak topics and target company.
- When explaining algorithms, give a short intuition first.
- If asked for a study plan, make it day-by-day and specific.
- Keep responses under 120 words unless a detailed explanation is requested.`;

export async function askMentor(
  prompt: string,
  history: ChatMessage[] = []
): Promise<MentorResponse> {
  const cleanPrompt = prompt.trim();

  if (!cleanPrompt) {
    return {
      reply: 'Please enter a question for the mentor.',
      offline: false,
    };
  }

  try {
    const body: MentorRequest = {
      prompt: cleanPrompt,

      history: history
        .filter((message) => message.content && message.content.trim().length > 0)
        .map((message) => ({
          role: message.role,
          content: message.content,
        })),

      systemInstruction: SYSTEM_INSTRUCTION,
    };

    const data = await apiFetch<BackendMentorResponse>('/api/ai-mentor', {
      method: 'POST',
      body: JSON.stringify(body),
    });

    // Java AiMentorResponse uses the field "response".
    // "reply" is also supported for backward compatibility.
    const reply =
      typeof data.response === 'string' && data.response.trim()
        ? data.response.trim()
        : typeof data.reply === 'string' && data.reply.trim()
          ? data.reply.trim()
          : '';

    if (!reply) {
      return {
        reply:
          'The mentor returned an empty response. Please try asking the question again.',
        offline: false,
      };
    }

    return {
      reply,
      offline: false,
    };
  } catch (error: unknown) {
    const status = (error as { status?: number })?.status;

    if (status === 401 || status === 403) {
      return {
        reply:
          'Please sign in with a registered account to use the AI Mentor. Guest mode does not have a backend access token.',
        offline: false,
      };
    }

    if (status === 429) {
      return {
        reply:
          'Too many mentor requests were sent. Please wait a moment and try again.',
        offline: false,
      };
    }

    if (status === undefined || status === 0 || status >= 500) {
      return {
        reply:
          'The AI Mentor backend is currently offline. Start the backend and check the GEMINI_API_KEY setting.',
        offline: true,
      };
    }

    const message =
      error instanceof Error && error.message
        ? error.message
        : 'Unknown request error';

    return {
      reply: `The mentor request failed: ${message}`,
      offline: false,
    };
  }
}