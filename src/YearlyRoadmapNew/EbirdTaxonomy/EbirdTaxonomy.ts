import { fetchEbirdTaxonomy } from './fetchEbirdTaxonomy';
import { parseRawEbirdTaxonomy } from './parseRawEbirdTaxonomy';
import defaultRawEbirdTaxonomy from './rawEbirdTaxonomy.txt?raw';

export class EbirdTaxonomy {
  private static SPECIES_PAGE_LINK_BASE = 'https://ebird.org/species';

  private speciesCommonNameToEbirdTaxon: ReturnType<
    typeof parseRawEbirdTaxonomy
  >;

  constructor(rawEbirdTaxonomy?: string) {
    this.speciesCommonNameToEbirdTaxon = parseRawEbirdTaxonomy(
      rawEbirdTaxonomy ?? defaultRawEbirdTaxonomy,
    );
  }

  public fetchEbirdTaxonomy = fetchEbirdTaxonomy;

  public getSpeciesPageLink(
    speciesCommonName: string,
    locationCode: string,
    includeLocationCode: boolean,
  ) {
    const ebirdSpecies = this.getTaxon(speciesCommonName);

    let link = `${EbirdTaxonomy.SPECIES_PAGE_LINK_BASE}/${ebirdSpecies.speciesCode}`;

    if (includeLocationCode) {
      link = `${link}/${locationCode}`;
    }

    return link;
  }

  public getTaxon(taxonCommonName: string) {
    const taxon = this.speciesCommonNameToEbirdTaxon.get(taxonCommonName);

    if (taxon === undefined) {
      throw new Error(`Unrecognized taxon: ${taxonCommonName}`);
    }

    return taxon;
  }

  public set rawEbirdTaxonomy(newRawEbirdTaxonomy: string) {
    this.speciesCommonNameToEbirdTaxon =
      parseRawEbirdTaxonomy(newRawEbirdTaxonomy);
  }
}
