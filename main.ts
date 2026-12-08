// Competition: Makefun (office one-liner)
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const joke = "Karen CC'd my manager on an email asking where the paperclips went, which is her way of saying she found a hobby.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

writeFileSync(join(dir, 'entry.txt'), joke, 'utf8');