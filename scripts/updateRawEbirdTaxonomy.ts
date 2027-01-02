import { writeFileSync } from 'fs';

import { fetchEbirdTaxonomy } from '../src/YearlyRoadmap/EbirdTaxonomy/fetchEbirdTaxonomy.ts';

const FILE_NAME = 'src/YearlyRoadmap/EbirdTaxonomy/rawEbirdTaxonomy.txt';

const response = await fetchEbirdTaxonomy();
const text = await response.text();
writeFileSync(FILE_NAME, text);
