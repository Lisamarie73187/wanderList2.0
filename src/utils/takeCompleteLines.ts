const LINE_BREAK = '\n';

export interface CompleteLines {
  lines: string[];
  rest: string;
}

export const takeCompleteLines = (text: string): CompleteLines => {
  const parts = text.split(LINE_BREAK);

  return {
    lines: parts.slice(0, -1).filter((line) => line.trim() !== ''),
    rest: parts.at(-1) ?? '',
  };
};
