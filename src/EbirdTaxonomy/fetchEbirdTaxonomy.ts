const URL = 'https://api.ebird.org/v2/ref/taxonomy/ebird';

export default async function fetchEbirdTaxonomy() {
  return fetch(URL);
}
