import { writeFileSync } from 'fs';

const FILE_NAME = 'src/ebirdTaxonomy/rawEbirdTaxonomy.txt';
const URL = 'https://api.ebird.org/v2/ref/taxonomy/ebird';

const response = await fetch(URL);
const text = await response.text();
writeFileSync(FILE_NAME, text);
