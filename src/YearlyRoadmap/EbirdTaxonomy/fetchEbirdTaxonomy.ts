const URL = 'https://api.ebird.org/v2/ref/taxonomy/ebird';

export async function fetchEbirdTaxonomy() {
  return fetch(URL);
}
