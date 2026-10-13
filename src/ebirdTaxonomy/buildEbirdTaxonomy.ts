import { readFileSync, writeFileSync } from 'fs';

import fetchEbirdTaxonomy from './fetchEbirdTaxonomy.ts';
import parseEbirdTaxonomy from './parseRawEbirdTaxonomy.ts';

const TEMPLATE_PATH = './src/ebirdTaxonomy/ebirdTaxonomyTemplate.txt';
const MERGE_TAG = '${parsedEbirdTaxonomy}';
const OUTPUT_PATH = './src/ebirdTaxonomy/ebirdTaxonomy.ts';

const template = readFileSync(TEMPLATE_PATH, { encoding: 'utf-8' });

const rawEbirdTaxonomy = await fetchEbirdTaxonomy();

const parsedEbirdTaxonomy = parseEbirdTaxonomy(rawEbirdTaxonomy);
let parsedEbirdTaxonomyAsString = '';

parsedEbirdTaxonomy.forEach(([commonName, ebirdTaxon]) => {
  parsedEbirdTaxonomyAsString += `["${commonName}", ${JSON.stringify(ebirdTaxon)}],\n`;
});

parsedEbirdTaxonomyAsString = `[\n${parsedEbirdTaxonomyAsString.trim()}\n]`;

const builtEbirdTaxonomy = template.replace(
  MERGE_TAG,
  parsedEbirdTaxonomyAsString,
);

writeFileSync(OUTPUT_PATH, builtEbirdTaxonomy, 'utf-8');

// fetchEbirdTaxonomy().then((rawEbirdTaxonomy) => {
//   const parsedEbirdTaxonomy = parseEbirdTaxonomy(rawEbirdTaxonomy);
//   let parsedEbirdTaxonomyAsString = '';

//   parsedEbirdTaxonomy.forEach(([commonName, ebirdTaxon]) => {
//     parsedEbirdTaxonomyAsString += `["${commonName}", ${JSON.stringify(ebirdTaxon)}],\n`;
//   });

//   parsedEbirdTaxonomyAsString = `[\n${parsedEbirdTaxonomyAsString.trim()}\n]`;

//   const builtEbirdTaxonomy = template.replace(
//     MERGE_TAG,
//     parsedEbirdTaxonomyAsString,
//   );

//   writeFileSync(OUTPUT_PATH, builtEbirdTaxonomy, 'utf-8');
// });
