import { recordToolProblems } from './toolProblems.ts';

export interface Usage {
  claudeCalls: number;
  googleCalls: number;
  inputTokens: number;
  outputTokens: number;
}

const CLAUDE_HOST = 'api.anthropic.com';
const GOOGLE_HOST = 'places.googleapis.com';

const readHost = (input: RequestInfo | URL): string =>
  new URL(input instanceof Request ? input.url : input).host;

const readTokens = async (
  response: Response,
): Promise<{ input: number; output: number }> => {
  const body: { usage?: { input_tokens?: number; output_tokens?: number } } =
    await response.clone().json();

  return {
    input: body.usage?.input_tokens ?? 0,
    output: body.usage?.output_tokens ?? 0,
  };
};

export const trackUsage = (send: typeof fetch) => {
  const usage: Usage = {
    claudeCalls: 0,
    googleCalls: 0,
    inputTokens: 0,
    outputTokens: 0,
  };

  const trackedFetch: typeof fetch = async (input, init) => {
    const host = readHost(input);

    usage.claudeCalls += host === CLAUDE_HOST ? 1 : 0;
    usage.googleCalls += host === GOOGLE_HOST ? 1 : 0;

    if (host === CLAUDE_HOST && typeof init?.body === 'string') {
      recordToolProblems(init.body);
    }

    const response = await send(input, init);

    if (host === CLAUDE_HOST && response.ok) {
      const { input: inputTokens, output: outputTokens } =
        await readTokens(response);

      usage.inputTokens += inputTokens;
      usage.outputTokens += outputTokens;
    }

    return response;
  };

  return { usage, trackedFetch };
};
