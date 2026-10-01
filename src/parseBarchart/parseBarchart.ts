import type Barchart from './types';
import type { TaxonomyCategory } from '../getTaxonCategory/types';

interface Options {
  removeCategories: TaxonomyCategory[];
}

export default function parseBarchart(
  barchartData: string,
  options?: Options,
): Barchart {
  const removeCategories = options?.removeCategories ?? [];
  console.log(removeCategories);

  const rows = barchartData.split('\n');

  const numTaxaRow = rows.find((row) => row.includes('Number of taxa'));

  if (numTaxaRow === undefined) {
    throw Error('Row containing number of taxa not found.');
  }

  const numTaxaAsString = /\d+/.exec(numTaxaRow)?.shift() ?? '0';
  const numTaxa = parseInt(numTaxaAsString, 10);

  const sampleSizeRowIndex = rows.findIndex((row) =>
    row.includes('Sample Size:'),
  );
  const sampleSizeRow = rows[sampleSizeRowIndex];

  if (sampleSizeRow === undefined) {
    throw Error('Row containing sample sizes not found.');
  }

  // After splitting, the first and last entries are introductory text and whitespace respectively and can be discarded.
  const sampleSizesAsStrings = sampleSizeRow.split('\t').slice(1, -1);
  const sampleSizesAsNumbers = sampleSizesAsStrings.map((sampleSize) =>
    parseInt(sampleSize, 10),
  );

  // All remaining rows are a taxon followed by its frequencies for each week of the year.
  const taxonRows = rows
    .slice(sampleSizeRowIndex + 2)
    .filter((row) => row !== '');
  const taxonToFrequencies = new Map<string, number[]>();

  taxonRows.forEach((row) => {
    // Each row is tab separated. After splitting the last column is whitespace and can be discarded.
    const columns = row.split('\t').slice(0, -1);
    const name = columns[0];
    const frequenciesAsStrings = columns.slice(1);
    const frequenciesAsNumbers = frequenciesAsStrings.map((frequency) =>
      parseFloat(frequency),
    );

    taxonToFrequencies.set(name, frequenciesAsNumbers);
  });

  return {
    numTaxa,
    sampleSizes: sampleSizesAsNumbers,
    taxonToFrequencies,
  };
}
