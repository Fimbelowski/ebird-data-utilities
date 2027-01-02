import { writeFileSync } from 'fs';

import { fetchEbirdTaxonomy } from '../src/YearlyRoadmapNew/EbirdTaxonomy/fetchEbirdTaxonomy.ts';

const FILE_NAME = 'src/ebirdTaxonomy/rawEbirdTaxonomy.txt';

const response = await fetchEbirdTaxonomy();
const text = await response.text();
writeFileSync(FILE_NAME, text);
