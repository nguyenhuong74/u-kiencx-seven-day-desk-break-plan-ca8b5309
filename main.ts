import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const plan = `7-Day Desk-Break Plan (no equipment; stop if pain or dizzy)
Day 1 10:00 Neck/shoulders: sit tall, feet flat. Ear-to-shoulder stretch 20s/side x2; shoulder rolls 30s each direction; chin tucks 8x, hold 3s. (3.5 min)
Day 2 15:00 Eyes: look 20ft away 20s x4; slow blinks 20x; palms over closed eyes 60s; near-thumb/far-wall focus 6x. (3 min)
Day 3 11:00 Posture/back: stand, chest opener 30s x2; seated spinal twist 20s/side; sit-to-stand 8x. (3.5 min)
Day 4 14:30 Breathing reset: sit, shoulders down. Inhale 4 counts, exhale 6, 8 rounds; natural breathing 60s, unclench jaw. (2.5 min)
Day 5 10:30 Wrists/arms: prayer stretch 20s x2; gentle reverse prayer 15s; finger spreads 10x; forearm shake-out 30s. (2.5 min)
Day 6 16:00 Hips/legs: stand holding desk, calf raises 12x; march in place 60s; knee lifts 8/side. (3.5 min)
Day 7 15:30 Full reset: walk 90s; neck stretch 20s/side; chest opener 30s; 4-in/6-out breathing 6 rounds. Finish seated tall. (4 min)`;

if (plan.trim().length === 0) {
  throw new Error("Entry text must not be empty.");
}
if ([...plan].length > 1000) {
  throw new Error(`Entry text is ${[...plan].length} characters; limit is 1000.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), plan, "utf8");
console.log(`Wrote ${plan.length} characters to entry.txt`);
