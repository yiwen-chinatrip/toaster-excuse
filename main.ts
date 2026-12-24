import fs from "node:fs";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line = "You haven't emptied my crumb tray since 2023, so yes, I cremated your toast as a cry for help.";
fs.writeFileSync(`${outputDirectory}/entry.txt`, line);
