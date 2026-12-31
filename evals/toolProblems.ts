import { AsyncLocalStorage } from 'node:async_hooks';
import type Anthropic from '@anthropic-ai/sdk';
import type { ToolProblem } from './types.ts';

interface ClaudeRequest {
  messages: Anthropic.MessageParam[];
}

const UNKNOWN_TOOL = 'unknown tool';
const currentRun = new AsyncLocalStorage<Map<string, ToolProblem>>();

const getBlocks = (
  message: Anthropic.MessageParam | undefined,
): Anthropic.ContentBlockParam[] =>
  message && typeof message.content !== 'string' ? message.content : [];

const findCall = (
  blocks: Anthropic.ContentBlockParam[],
  callId: string,
): Anthropic.ToolUseBlockParam | undefined =>
  blocks
    .filter((block) => block.type === 'tool_use')
    .find(({ id }) => id === callId);

export const recordToolProblems = (requestBody: string) => {
  const { messages }: ClaudeRequest = JSON.parse(requestBody);
  const calls = getBlocks(messages.at(-2));

  getBlocks(messages.at(-1)).forEach((block) => {
    if (block.type === 'tool_result' && block.is_error) {
      const call = findCall(calls, block.tool_use_id);

      currentRun.getStore()?.set(block.tool_use_id, {
        tool: call?.name ?? UNKNOWN_TOOL,
        problem: String(block.content),
        sent: call?.input ?? null,
      });
    }
  });
};

export const collectToolProblems = async <Result>(
  work: () => Promise<Result>,
): Promise<{ result: Result; problems: ToolProblem[] }> => {
  const found = new Map<string, ToolProblem>();
  const result = await currentRun.run(found, work);

  return { result, problems: [...found.values()] };
};
