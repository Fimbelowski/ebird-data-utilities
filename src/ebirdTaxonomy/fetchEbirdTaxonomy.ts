const URL = 'https://api.ebird.org/v2/ref/taxonomy/ebird';

export default async function fetchEbirdTaxonomy() {
  const response = await fetch(URL);
  return response.text();
}
