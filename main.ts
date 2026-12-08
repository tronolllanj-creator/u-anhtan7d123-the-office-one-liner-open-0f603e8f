// Competition: MAKEFUN Entry
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const joke = "I watched Dave open a spreadsheet named Final_v12_ACTUAL_this_time.xlsx and age five years in a single keystroke.";

writeFileSync(join(dir, 'entry.txt'), joke, 'utf8');
