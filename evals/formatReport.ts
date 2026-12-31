import type { EvalRun, Outcome, ScoreName } from './types.ts';
import type { Cost } from './getCost.ts';
import type { Usage } from './usage.ts';

const SCORE_NAMES: ScoreName[] = ['finished', 'open', 'distance', 'meals'];
const NAME_WIDTH = 15;
const SCORE_WIDTH = 10;
const OUTCOME_LABEL: Record<Outcome, string> = {
  pass: 'pass',
  fail: 'FAIL',
  'not-scored': '-',
};

const DOLLAR_DECIMALS = 4;

const formatDollars = (dollars: number): string =>
  `$${dollars.toFixed(DOLLAR_DECIMALS)}`;

const formatCost = (cost: Cost | null): string =>
  cost
    ? `Cost: Claude ${formatDollars(cost.claudeDollars)}, Google $0 to ${formatDollars(cost.googleDollarsIfNotFree)}, at most ${formatDollars(cost.mostDollars)}`
    : 'Cost: $0, this was a fake run';

const formatRow = (name: string, cells: string[]): string =>
  [
    name.padEnd(NAME_WIDTH),
    ...cells.map((cell) => cell.padEnd(SCORE_WIDTH)),
  ].join('');

const formatTotal = (runs: EvalRun[], name: ScoreName): string => {
  const outcomes = runs
    .map(({ scores }) => scores[name].outcome)
    .filter((outcome) => outcome !== 'not-scored');
  const passed = outcomes.filter((outcome) => outcome === 'pass');

  return outcomes.length > 0 ? `${passed.length}/${outcomes.length}` : '-';
};

const formatFailures = ({ caseId, scores, error }: EvalRun): string[] =>
  SCORE_NAMES.filter((name) => scores[name].outcome === 'fail').map(
    (name) => `${caseId}, ${name}: ${error ?? scores[name].detail}`,
  );

const readReason = (sent: unknown): string[] =>
  typeof sent === 'object' &&
  sent !== null &&
  'reason' in sent &&
  typeof sent.reason === 'string'
    ? [
        `  Claude wrote (${sent.reason.trim().length} characters): ${sent.reason}`,
      ]
    : [];

const formatProblems = ({ caseId, problems }: EvalRun): string[] =>
  problems.flatMap(({ tool, problem, sent }) => [
    `${caseId}, ${tool}: ${problem}`,
    ...readReason(sent),
  ]);

export const formatReport = (
  runs: EvalRun[],
  usage: Usage,
  cost: Cost | null,
): string => {
  const failures = runs.flatMap(formatFailures);
  const problems = runs.flatMap(formatProblems);

  return [
    formatRow('day', [...SCORE_NAMES, 'retries', 'seconds']),
    ...runs.map(({ caseId, scores, retries, seconds }) =>
      formatRow(caseId, [
        ...SCORE_NAMES.map((name) => OUTCOME_LABEL[scores[name].outcome]),
        String(retries),
        seconds.toFixed(1),
      ]),
    ),
    formatRow(
      'TOTAL',
      SCORE_NAMES.map((name) => formatTotal(runs, name)),
    ),
    ...(failures.length > 0 ? ['', 'What failed:', ...failures] : []),
    ...(problems.length > 0 ? ['', 'Sent back to Claude:', ...problems] : []),
    '',
    `Claude: ${usage.claudeCalls} calls, ${usage.inputTokens} tokens in, ${usage.outputTokens} tokens out`,
    `Google: ${usage.googleCalls} searches`,
    formatCost(cost),
    '',
  ].join('\n');
};
