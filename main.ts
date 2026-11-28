import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The printer's comeback: a 137-page contract, one word per page.
const TEXT =
  "I printed your 137-page contract one word per page. It took 1,024 sheets. You signed the last one.";

mkdirSync("/output", { recursive: true });
const target = "/output/entry.txt";
writeFileSync(target, TEXT, "utf8");
chmodSync(target, 0o644);

// fix Gate 9: +1 insertion (printer v4, 28 Nov 2026)
