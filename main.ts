import fs from "node:fs";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line = "I'm not burning your toast. I'm just giving your breakfast the personality it clearly lacks.";
fs.writeFileSync(`${outputDirectory}/entry.txt`, line);
