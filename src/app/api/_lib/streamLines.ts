const NDJSON_CONTENT_TYPE = 'application/x-ndjson';
const NO_STORE = 'no-store';

export type SendLine<Line> = (line: Line) => void;

export const streamLines = <Line>(
  run: (send: SendLine<Line>) => Promise<void>,
): Response => {
  const encoder = new TextEncoder();
  let isCancelled = false;

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send: SendLine<Line> = (line) => {
        if (!isCancelled) {
          controller.enqueue(encoder.encode(`${JSON.stringify(line)}\n`));
        }
      };

      await run(send);

      if (!isCancelled) {
        controller.close();
      }
    },
    cancel() {
      isCancelled = true;
    },
  });

  return new Response(body, {
    headers: {
      'Content-Type': NDJSON_CONTENT_TYPE,
      'Cache-Control': NO_STORE,
    },
  });
};
