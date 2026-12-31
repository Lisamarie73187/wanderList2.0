import { mkdir, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { evalCases } from './cases.ts';
import { fakeFetch } from './fakeFetch.ts';
import { formatReport } from './formatReport.ts';
import { getCost } from './getCost.ts';
import { runCase } from './runCase.ts';
import type { EvalCase, EvalRun } from './types.ts';
import { trackUsage } from './usage.ts';

const RUNS_PER_CASE = 3;
const PLANS_AT_ONCE = 3;
const FAKE_KEY = 'fake-key';
const RESULTS_FOLDER = new URL('./results/', import.meta.url);

const { values: options } = parseArgs({
  options: {
    all: { type: 'boolean', default: false },
    fake: { type: 'boolean', default: false },
    case: { type: 'string', default: evalCases[0].id },
  },
});

const pickCases = (): EvalCase[] => {
  if (options.all) {
    return evalCases.flatMap((evalCase) =>
      Array.from({ length: RUNS_PER_CASE }, () => evalCase),
    );
  }

  const chosen = evalCases.filter(({ id }) => id === options.case);

  if (chosen.length === 0) {
    const ids = evalCases.map(({ id }) => id).join(', ');

    throw new Error(`No day called "${options.case}". Use one of: ${ids}.`);
  }

  return chosen;
};

const runInBatches = async (cases: EvalCase[]): Promise<EvalRun[]> => {
  const runs: EvalRun[] = [];

  for (let start = 0; start < cases.length; start += PLANS_AT_ONCE) {
    const batch = cases.slice(start, start + PLANS_AT_ONCE);

    runs.push(...(await Promise.all(batch.map(runCase))));
    process.stdout.write(`${runs.length} of ${cases.length} plans done\n`);
  }

  return runs;
};

const saveResults = async (results: unknown): Promise<string> => {
  const name = `${new Date().toISOString().replaceAll(':', '-')}.json`;

  await mkdir(RESULTS_FOLDER, { recursive: true });
  await writeFile(
    new URL(name, RESULTS_FOLDER),
    `${JSON.stringify(results, null, 2)}\n`,
  );

  return name;
};

const cases = pickCases();
const { usage, trackedFetch } = trackUsage(options.fake ? fakeFetch : fetch);

globalThis.fetch = trackedFetch;

if (options.fake) {
  process.env.ANTHROPIC_API_KEY = FAKE_KEY;
  process.env.GOOGLE_PLACES_API_KEY = FAKE_KEY;
}

process.stdout.write(
  `${options.fake ? 'FAKE, free' : 'REAL, paid'}: ${cases.length} plan(s)\n`,
);

const runs = await runInBatches(cases);
const cost = options.fake ? null : getCost(usage);

process.stdout.write(`\n${formatReport(runs, usage, cost)}`);

if (!options.fake) {
  process.stdout.write(
    `Saved to evals/results/${await saveResults({ cost, usage, runs })}\n`,
  );
}
