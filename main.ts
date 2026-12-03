import * as fs from 'node:fs';

const entry = "Five stars for the $18 artisanal brie and fancy candles, zero stars for the three-day neck spasm caused by sneezing while sitting.";

try {
  fs.writeFileSync('/output/entry.txt', entry);
} catch (e) {
  // In local dev, /output might not exist; we ignore this as per instructions.
}
