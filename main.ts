// Crest Rider — entrypoint.
// The grader runs `node /bot/main.ts`. The strategy lives in strategy.ts;
// the SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.

import { runBot } from './vendor/makefun-bot.ts';
import { createCrestBot, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createCrestBot(DEFAULT_PARAMS));
